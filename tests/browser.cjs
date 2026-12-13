const assert = require('node:assert/strict');
const { chromium, firefox } = require('playwright');
const { AxeBuilder } = require('@axe-core/playwright');

const origin = process.env.PREVIEW_URL ?? 'http://127.0.0.1:8768';
const english = ['/', '/experience/', '/projects/', '/contact/', '/privacy/'];
const routes = [...english, ...english.map(route => '/it' + route)];
const viewportSizes = [{ width: 320, height: 800 }, { width: 390, height: 844 }, { width: 640, height: 650 }, { width: 1280, height: 800 }];

(async () => {
  const name = process.argv[2] ?? 'chromium';
  const engine = { chromium, firefox }[name];
  const browser = await engine.launch(name === 'chromium' ? { chromiumSandbox: true } : {});
  try {
    const noScripts = await browser.newContext({ javaScriptEnabled: false });
    const textPage = await noScripts.newPage();
    await textPage.goto(origin);
    assert.equal(await textPage.getByRole('heading', { name: 'How I work' }).count(), 1);
    await textPage.getByRole('link', { name: /Leggi in italiano/ }).click();
    assert.equal(await textPage.getByRole('heading', { name: 'Come lavoro' }).count(), 1);
    await textPage.getByRole('link', { name: /Read in English/ }).click();
    await textPage.getByRole('link', { name: /^Experience/ }).click();
    assert.equal(new URL(textPage.url()).pathname, '/experience/');
    assert.equal(await textPage.locator('.experience-stop').count(), 5);
    await textPage.getByText('Roles and progression').click();
    assert.equal(await textPage.locator('.role-progression').getAttribute('open'), '');
    await textPage.goto(origin + '/projects/#item-openrisk');
    assert.equal(await textPage.locator('.work-row').count(), 6);
    assert.match(await textPage.locator('#item-openrisk .project-contribution').innerText(), /Principal designer/);
    await textPage.getByRole('link', { name: 'Start a conversation' }).click();
    const linkedin = textPage.getByRole('link', { name: /Connect on LinkedIn/ });
    assert.equal(await linkedin.getAttribute('href'), 'https://www.linkedin.com/in/rauldemaio/');
    await textPage.getByRole('link', { name: /Leggi in italiano/ }).click();
    assert.equal(new URL(textPage.url()).pathname, '/it/contact/');
    assert.equal(await textPage.locator('html').getAttribute('lang'), 'it');
    assert.equal(await textPage.getByRole('link', { name: /Contattami su LinkedIn/ }).count(), 1);
    await noScripts.close();

    const context = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await context.newPage();
    const errors = [];
    const thirdPartyRequests = [];
    context.on('request', request => {
      if (/^https?:/.test(request.url()) && new URL(request.url()).origin !== new URL(origin).origin) {
        thirdPartyRequests.push(request.url());
      }
    });
    page.on('pageerror', error => errors.push(error.message));
    page.on('response', response => {
      if (response.url().startsWith(origin) && response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
    });

    for (const viewport of viewportSizes) {
      await page.setViewportSize(viewport);
      for (const route of routes) {
        const italian = route.startsWith('/it/');
        const navigation = await page.goto(origin + route);
        assert.equal(await page.locator('html').getAttribute('lang'), italian ? 'it' : 'en');
        assert.ok([200, 304].includes(navigation.status()), route);
        await page.evaluate(() => document.fonts.ready);
        assert.equal(await page.locator('h1').count(), 1);
        assert.equal(await page.locator('[rel=canonical]').getAttribute('href'), 'https://radema.github.io' + route);
        assert.equal(await page.locator('[property="og:image"]').getAttribute('content'), 'https://radema.github.io/assets/social' + (italian ? '-it' : '') + '.png');
        assert.equal(await page.locator('[rel=alternate][hreflang]').count(), 3);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `overflow at ${route} ${viewport.width}`);
        assert.equal(await page.getByRole('button', { name: /Reduced motion|Movimento ridotto/ }).isDisabled(), true);
        if (viewport.width === 390 || viewport.width === 1280) {
          const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
          assert.deepEqual(result.violations.map(({ id, nodes }) => [id, nodes.map(node => node.target)]), [], route);
        }
        if (process.env.SCREENSHOT_DIR && viewport.width !== 320) {
          await page.screenshot({ path: `${process.env.SCREENSHOT_DIR}/${name}-${viewport.width}-${route.slice(1).replaceAll('/', '-') || 'home'}.png` });
        }
        await page.getByRole('radio', { name: /^(Dark|Scuro)$/ }).check();
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
        if (viewport.width === 390 || viewport.width === 1280) {
          const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
          assert.deepEqual(result.violations.map(({ id, nodes }) => [id, nodes.map(node => node.target)]), [], route);
        }
        await page.getByRole('radio', { name: 'Auto' }).check();
      }
    }

    for (const [source, target] of [
      ['#work', '/projects/'], ['#projects', '/projects/'], ['#journey', '/experience/'],
      ['#experience/digital-transformation', '/experience/#experience-digital-transformation'],
      ['#work/openrisk', '/projects/#item-openrisk'], ['#contact', '/contact/'],
    ]) {
      await page.goto(origin + '/' + source);
      await page.waitForURL(origin + target);
    }
    await page.goto(origin + '/projects/#item-wiki');
    await page.getByRole('link', { name: /Leggi in italiano/ }).click();
    assert.equal(new URL(page.url()).hash, '#item-wiki');
    assert.equal(new URL(page.url()).pathname, '/it/projects/');
    await page.getByRole('link', { name: /Read in English/ }).click();
    assert.equal(new URL(page.url()).pathname, '/projects/');
    await page.setViewportSize({ width: 1280, height: 800 });
    const directLink = page.getByRole('link', { name: 'Direct link to LLM Wiki' });
    const initialColor = await directLink.evaluate(link => getComputedStyle(link).color);
    await directLink.hover();
    await page.waitForFunction(
      color => {
        const hoveredLink = document.querySelector('.permalink:hover');
        return hoveredLink && getComputedStyle(hoveredLink).color !== color;
      }, initialColor,
      { timeout: 3000 },
    );
    await page.goto(origin + '/contact/');
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    const canvasState = () => page.locator('#reader-field').evaluate(canvas => canvas.toDataURL());
    let canvas = await canvasState();
    await page.waitForTimeout(100);
    assert.notEqual(await canvasState(), canvas, 'canvas is animated');
    await page.getByRole('button', { name: 'Pause animation' }).click();
    canvas = await canvasState();
    await page.waitForTimeout(100);
    assert.equal(await canvasState(), canvas, 'canvas stays still when paused');
    await page.getByRole('radio', { name: 'Dark' }).check();
    await page.goto(origin + '/projects/');
    assert.equal(await page.getByRole('button', { name: 'Resume animation' }).isVisible(), true);
    const darkMode = page.getByRole('radio', { name: 'Dark' });
    assert.equal(await darkMode.isChecked(), true);
    await darkMode.focus();
    await page.keyboard.press('ArrowRight');
    assert.equal(await page.getByRole('radio', { name: 'Auto' }).isChecked(), true);
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.waitForFunction(() => document.documentElement.classList.contains('dark'), null, { timeout: 3000 });
    await page.emulateMedia({ colorScheme: 'light' });
    await page.waitForFunction(() => !document.documentElement.classList.contains('dark'), null, { timeout: 3000 });
    await page.getByRole('radio', { name: 'Light' }).check();
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.waitForFunction(() => !document.documentElement.classList.contains('dark'), null, { timeout: 3000 });

    await page.goto(origin + '/');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'content');
    await page.getByRole('link', { name: /^Projects/ }).focus();
    await page.keyboard.press('Enter');
    await page.waitForURL(origin + '/projects/');
    await page.goBack();
    assert.equal(new URL(page.url()).pathname, '/');
    await page.getByRole('button', { name: 'Resume animation' }).click();
    await page.getByRole('link', { name: /^Projects/ }).hover();
    await page.waitForFunction(() => {
      const field = document.getElementById('field');
      const pixels = field.getContext('2d').getImageData(0, 0, field.width, field.height).data;
      for (let offset = 0; offset < pixels.length; offset += 4) {
        const [red, green, blue, alpha] = pixels.subarray(offset, offset + 4);
        if (alpha >= 18 && red > green + 25 && red > blue + 25) return true;
      }
      return false;
    }, null, { timeout: 3000 });
    if (process.env.SCREENSHOT_DIR) {
      await page.screenshot({ path: `${process.env.SCREENSHOT_DIR}/${name}-home-destination-hover.png` });
    }
    assert.deepEqual(errors, []);

    for (const asset of ['/assets/social.png', '/assets/social-it.png', '/assets/favicon.svg', '/robots.txt']) {
      assert.equal((await context.request.get(origin + asset)).ok(), true, asset);
    }
    const sitemap = await (await context.request.get(origin + '/sitemap.xml')).text();
    for (const route of routes) assert.ok(sitemap.includes(`<loc>https://radema.github.io${route}</loc>`), route);
    assert.deepEqual(await context.cookies(), []);
    assert.deepEqual(thirdPartyRequests, []);
    console.log(`${name}: ten routes across four widths, no-script, legacy links, keyboard, history, motion, theme, locale links, hover, responsive field, metadata and axe checks passed`);
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});

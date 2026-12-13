const assert = require('node:assert/strict');
const { chromium, firefox } = require('playwright');
const { AxeBuilder } = require('@axe-core/playwright');

const origin = process.env.PREVIEW_URL ?? 'http://127.0.0.1:8768';
const routes = ['/', '/experience/', '/projects/', '/contact/'];
const viewportSizes = [{ width: 320, height: 800 }, { width: 390, height: 844 }, { width: 640, height: 650 }, { width: 1280, height: 800 }];

(async () => {
  const name = process.argv[2] ?? 'chromium';
  const engine = { chromium, firefox }[name];
  const browser = await engine.launch(name === 'chromium' ? { chromiumSandbox: true } : {});
  try {
    const noScripts = await browser.newContext({ javaScriptEnabled: false });
    const textPage = await noScripts.newPage();
    await textPage.goto(origin);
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
    await noScripts.close();

    const context = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('response', response => {
      if (response.url().startsWith(origin) && response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
    });

    for (const viewport of viewportSizes) {
      await page.setViewportSize(viewport);
      for (const route of routes) {
        const navigation = await page.goto(origin + route);
        assert.ok([200, 304].includes(navigation.status()), route);
        await page.evaluate(() => document.fonts.ready);
        assert.equal(await page.locator('h1').count(), 1);
        assert.equal(await page.locator('[rel=canonical]').getAttribute('href'), 'https://radema.github.io' + route);
        assert.equal(await page.locator('[property="og:image"]').getAttribute('content'), 'https://radema.github.io/assets/social.png');
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `overflow at ${route} ${viewport.width}`);
        assert.equal(await page.getByRole('button', { name: 'Reduced motion' }).isDisabled(), true);
        if (viewport.width === 390 || viewport.width === 1280) {
          const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
          assert.deepEqual(result.violations.map(({ id, nodes }) => [id, nodes.map(node => node.target)]), [], route);
        }
        if (process.env.SCREENSHOT_DIR && viewport.width !== 320) {
          await page.screenshot({ path: `${process.env.SCREENSHOT_DIR}/${name}-${viewport.width}-${route.split('/')[1] || 'home'}.png` });
        }
        await page.getByRole('button', { name: /Dark theme|Light theme/ }).click();
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
        if (viewport.width === 390 || viewport.width === 1280) {
          const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
          assert.deepEqual(result.violations.map(({ id, nodes }) => [id, nodes.map(node => node.target)]), [], route);
        }
        await page.getByRole('button', { name: /Dark theme|Light theme/ }).click();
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
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    const canvasState = () => page.locator('#reader-field').evaluate(canvas => canvas.toDataURL());
    let canvas = await canvasState();
    await page.waitForTimeout(100);
    assert.notEqual(await canvasState(), canvas, 'canvas is animated');
    await page.getByRole('button', { name: 'Pause motion' }).click();
    canvas = await canvasState();
    await page.waitForTimeout(100);
    assert.equal(await canvasState(), canvas, 'canvas stays still when paused');
    await page.getByRole('button', { name: 'Dark theme' }).click();
    await page.goto(origin + '/projects/');
    assert.equal(await page.getByRole('button', { name: 'Resume motion' }).isVisible(), true);
    assert.equal(await page.getByRole('button', { name: 'Light theme' }).isVisible(), true);

    await page.goto(origin + '/');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'content');
    await page.getByRole('link', { name: /^Projects/ }).focus();
    await page.keyboard.press('Enter');
    await page.waitForURL(origin + '/projects/');
    await page.goBack();
    assert.equal(new URL(page.url()).pathname, '/');
    assert.deepEqual(errors, []);

    const image = await context.request.get(origin + '/assets/social.png');
    assert.equal(image.ok(), true);
    console.log(`${name}: four routes across four widths, no-script, legacy links, keyboard, history, motion, theme, metadata and axe checks passed`);
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});

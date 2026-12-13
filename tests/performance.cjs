const { chromium, devices } = require('playwright');

const origin = process.env.PREVIEW_URL ?? 'http://127.0.0.1:8768';

(async () => {
  const browser = await chromium.launch({ chromiumSandbox: true });
  try {
    for (const route of ['/', '/experience/', '/projects/', '/contact/', '/it/', '/it/projects/']) {
      const context = await browser.newContext(devices['Pixel 7']);
      const page = await context.newPage();
      const session = await context.newCDPSession(page);
      await session.send('Network.enable');
      await session.send('Network.setCacheDisabled', { cacheDisabled: true });
      await session.send('Network.emulateNetworkConditions', {
        offline: false,
        latency: 150,
        downloadThroughput: 200_000,
        uploadThroughput: 90_000,
      });
      await session.send('Emulation.setCPUThrottlingRate', { rate: 4 });
      await page.addInitScript(() => {
        window.metrics = { lcpMs: 0, cls: 0 };
        new PerformanceObserver(list => {
          window.metrics.lcpMs = Math.round(list.getEntries().at(-1).startTime);
        }).observe({ type: 'largest-contentful-paint', buffered: true });
        new PerformanceObserver(list => {
          for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.metrics.cls += entry.value;
        }).observe({ type: 'layout-shift', buffered: true });
      });
      await page.goto(origin + route);
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(500);
      const metrics = await page.evaluate(() => ({
        ...window.metrics,
        fcpMs: Math.round(performance.getEntriesByName('first-contentful-paint')[0].startTime),
        responseBodyBytes: [performance.getEntriesByType('navigation')[0], ...performance.getEntriesByType('resource')]
          .reduce((sum, entry) => sum + entry.encodedBodySize, 0),
      }));
      console.log(JSON.stringify({ route, ...metrics }));
      await context.close();
    }
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});

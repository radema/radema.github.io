# Raul de Maio

A static portfolio about AI, agents and data, from hands-on work to strategy and organisational adoption.

## Edit and preview

Edit professional and project content in `src/`. The page builder combines that content with shared templates. Run `npm run build` and commit the generated HTML, robots.txt and sitemap.xml with the source changes. The checked-in files serve directly from the repository root on GitHub Pages.

Run `python3 -m http.server 8768 --bind 127.0.0.1` from the repository root and open http://127.0.0.1:8768/. English pages are at the site root and the corresponding Italian pages are under `/it/`. The language link opens the equivalent page and carries over role or project anchors when scripts are enabled. Stable anchors identify individual roles and projects. The homepage script maps legacy fragment links to the current addresses.

[DESIGN.md](DESIGN.md) records the shared components and visual tokens. The site self-hosts the Latin variable WOFF2 editions of [Source Sans 3](https://fonts.google.com/specimen/Source+Sans+3) and [Source Serif 4](https://fonts.google.com/specimen/Source+Serif+4). Their licenses are in `assets/`.

## Verify

With the preview running:

```sh
npm run check
npm ci
npx playwright install chromium --only-shell firefox
npm test
```

The browser checks cover direct requests, the site with scripts disabled, layout at four widths, legacy routes, keyboard navigation, history, theme, motion and automated axe accessibility checks. Run `npm run perf` for cold-load measurements under mobile network and CPU throttling. Set `PREVIEW_URL` to test another origin. Set `SCREENSHOT_DIR` to save desktop and mobile captures. See [DESIGN.md](DESIGN.md) for contrast and motion constraints.

GitHub Pages publishes from the root of `main`. Release review covers the current source, the public HTTPS response and its canonical URLs, and the sitemap and social image served by Pages.

## Hosting and privacy

The site runs on public GitHub Pages with the existing `github.io` address, under the GitHub Free limits. It uses no paid services or third-party requests during page load. The privacy page describes GitHub Pages security logging and the two local preferences. Check the public HTTPS response and its redirect after deployment. Reassess the privacy notice and consent requirements if analytics, forms, or third-party embeds are introduced.

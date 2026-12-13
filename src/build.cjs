const { readFileSync, mkdirSync, writeFileSync } = require('node:fs');
const { resolve, dirname } = require('node:path');
const { renderPage } = require('./templates.cjs');
const { text, paths, pathFor, site, name, blog } = require('./text.cjs');

const root = resolve(__dirname, '..');
const pages = Object.entries(text).flatMap(([lang, labels]) => paths.map((route, index) => ({
  lang,
  route,
  path: pathFor(lang, route),
  title: route === '/' ? `${name} — ${labels.titles[index]}` : `${labels.titles[index]} — ${name}`,
  description: labels.descriptions[index],
})));
const profile = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': site + '/#raul-de-maio',
  name,
  url: site + '/',
  sameAs: ['https://www.linkedin.com/in/rauldemaio/', 'https://github.com/radema', blog],
};

function alternates(route) {
  return [
    ['en', route],
    ['it', pathFor('it', route)],
    ['x-default', route],
  ].map(([language, path]) => `  <link rel="alternate" hreflang="${language}" href="${site}${path}">`).join('\n');
}

function html(page) {
  const { lang, route, title, description } = page;
  const labels = text[lang];
  const url = site + page.path;
  const isHome = route === '/';
  const socialImage = lang === 'it' ? 'social-it.png' : 'social.png';
  return `<!doctype html>
<html lang="${lang}" data-type="C">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  <meta name="referrer" content="no-referrer">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; base-uri 'none'; form-action 'none'">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <link rel="canonical" href="${url}">
${alternates(route)}
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/assets/sourceserif4.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/assets/sourcesans3.woff2" as="font" type="font/woff2" crossorigin>
  <meta property="og:type" content="website">
  <meta property="og:locale" content="${lang === 'it' ? 'it_IT' : 'en_GB'}">
  <meta property="og:site_name" content="${name}">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="${site}/assets/${socialImage}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${name}. ${labels.titles[0]}.">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="stylesheet" href="/style.css">
  <script src="/preferences.js"></script>
  ${isHome ? `<script type="application/ld+json">${JSON.stringify(profile)}</script>` : ''}
  ${isHome && lang === 'en' ? '<script src="/legacy.js" defer></script>' : ''}
  <script src="/app.js" defer></script>
</head>
<body data-pause="${labels.motion}" data-resume="${labels.resume}" data-reduced="${labels.reduced}">
<a class="skip" href="${isHome ? '#content' : '#reader-title'}">${labels.skip}</a>
${renderPage(page)}
</body>
</html>
`;
}

const output = new Map(pages.map(page => [page.path.slice(1) + 'index.html', html(page).replace(/[ \t]+$/gm, '')]));
output.set('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);
output.set('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(page => `  <url><loc>${site}${page.path}</loc></url>`).join('\n')}
</urlset>
`);

for (const [file, contents] of output) {
  const destination = resolve(root, file);
  if (process.argv.includes('--check')) {
    if (readFileSync(destination, 'utf8') !== contents) {
      console.error(`Generated file differs: ${file}`);
      process.exitCode = 1;
    }
  } else {
    mkdirSync(dirname(destination), { recursive: true });
    writeFileSync(destination, contents);
  }
}

const { readFileSync, mkdirSync, writeFileSync } = require('node:fs');
const { resolve, dirname } = require('node:path');
const { homePage, experiencePage, projectsPage, contactPage } = require('./templates.cjs');

const root = resolve(__dirname, '..');
const site = 'https://radema.github.io';
const name = 'Raul de Maio';
const blog = 'https://errediemme.substack.com/';
const pages = [
  { path: '/', title: `${name} — AI, agents and data`, description: 'Raul de Maio connects hands-on work in AI, agents and data with strategy, adoption and delivery.', render: homePage },
  { path: '/experience/', label: 'Experience', description: 'Explore Raul de Maio’s career across AI, data and digital transformation, including roles, progression, research and education.', render: experiencePage },
  { path: '/projects/', label: 'Projects', description: 'Explore Raul de Maio’s personal work in agent workflows, knowledge systems, healthcare accessibility and decision support.', render: projectsPage },
  { path: '/contact/', label: 'Contact', description: 'Connect with Raul de Maio on LinkedIn about professional opportunities, AI strategy and adoption, or collaboration.', render: contactPage },
];

const profile = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': site + '/#raul-de-maio',
  name,
  url: site + '/',
  sameAs: ['https://www.linkedin.com/in/rauldemaio/', 'https://github.com/radema', blog],
};

function reader(page) {
  const links = [...pages.slice(1, 3), { path: blog, label: 'Blog ↗' }, pages[3]];
  return `<div class="reader-page has-animated-field">
  <header class="reader-bar">
    <a class="signature" href="/">${name}</a>
    <nav class="section-nav" aria-label="Sections">
      ${links.map(link => `<a href="${link.path}"${link.path === page.path ? ' aria-current="page"' : ''}${link.path === blog ? ' target="_blank" rel="noreferrer"' : ''}>${link.label}</a>`).join('\n      ')}
    </nav>
    <div class="reader-actions">
      <a href="/" aria-label="Home"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m7-7-7 7 7 7"/></svg>Home</a>
      <button hidden data-theme>Dark theme</button>
    </div>
  </header>
  <canvas id="reader-field" aria-hidden="true"></canvas>
  <main id="reader-body" aria-labelledby="reader-title">${page.render()}</main>
</div>`;
}

function html(page) {
  const title = page.title ?? `${page.label} — ${name}`;
  const url = site + page.path;
  const isHome = page.path === '/';
  return `<!doctype html>
<html lang="en" data-type="C">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  <title>${title}</title>
  <meta name="description" content="${page.description}">
  <link rel="canonical" href="${url}">
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${name}">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${page.description}">
  <meta property="og:image" content="${site}/assets/social.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Raul de Maio. AI, agents and data.">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="stylesheet" href="/style.css">
  <script src="/preferences.js"></script>
  ${isHome ? `<script type="application/ld+json">${JSON.stringify(profile)}</script>\n  <script src="/legacy.js" defer></script>` : ''}
  <script src="/app.js" defer></script>
</head>
<body>
<a class="skip" href="${isHome ? '#content' : '#reader-title'}">Skip to content</a>
${isHome ? homePage() : reader(page)}
</body>
</html>
`;
}

const output = new Map(pages.map(page => [page.path.slice(1) + 'index.html', html(page).replace(/[ 	]+$/gm, '')]));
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

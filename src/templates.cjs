const items = require('./data.js');
const englishExperience = require('./cv-data.js');
const italianProjects = require('./projects-it.cjs');
const { text, pathFor, name, blog } = require('./text.cjs');

const linkedIn = 'https://www.linkedin.com/in/rauldemaio/';
const github = 'https://github.com/radema';
const privacyStatement = 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement';
const icons = {
  experience: '<circle cx="16" cy="16" r="11"/><path d="m21 11-3 7-7 3 3-7Z"/>',
  projects: '<rect x="5" y="10" width="22" height="16" rx="2"/><path d="M11 10V6h10v4M5 16c7 5 15 5 22 0M16 17v5"/>',
  blog: '<path d="m8 20-2 7 7-2L27 11l-5-5Z M19 9l5 5M8 20l5 5"/>',
  contact: '<path d="M7 6h18a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H14l-7 5v-5H7a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z M11 12h10M11 17h7"/>',
  code: '<path d="m11 10-6 6 6 6m10-12 6 6-6 6m-3-15-4 18"/>',
};

function icon(key) {
  return `<span class="mark" aria-hidden="true"><svg viewBox="0 0 32 32" aria-hidden="true">${icons[key]}</svg></span>`;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

function htmlList(list) {
  return `<ul>${list.map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ul>`;
}

function intro(title, lead, note) {
  return `<div class="reading page-intro">
    <h1 id="reader-title" tabindex="-1">${title}</h1>
    ${lead ? `<p class="lead">${lead}</p>` : ''}
    ${note ? `<p class="note">${note}</p>` : ''}
  </div>`;
}

function externalLink(url, label) {
  return `<a href="${escapeHTML(url)}" target="_blank" rel="noreferrer">${escapeHTML(label)} <span aria-hidden="true">↗</span></a>`;
}

function languageLink(page) {
  const alternate = page.lang === 'en' ? 'it' : 'en';
  const label = alternate === 'it' ? 'Leggi in italiano' : 'Read in English';
  return `<a class="language-link" href="${pathFor(alternate, page.route)}" lang="${alternate}"
    hreflang="${alternate}" aria-label="${label}" title="${label}">
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z"/>
    </svg>
    <span aria-hidden="true">${alternate.toUpperCase()}</span>
  </a>`;
}

function renderPage(page) {
  const { lang, route } = page;
  const labels = text[lang];
  const italian = lang === 'it';
  const t = (en, it) => italian ? it : en;
  const href = path => pathFor(lang, path);

  function motionControl() {
    return `<div class="reader-motion-control" hidden><button hidden data-motion>${labels.motion}</button></div>`;
  }

  function themeControl() {
    const choices = {
      light: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',
      dark: '<path d="M20.5 15.1A8.8 8.8 0 0 1 8.9 3.5 8.8 8.8 0 1 0 20.5 15.1Z"/>',
      auto: '<rect x="3" y="4" width="18" height="13" rx="1.5"/><path d="M12 17v4m-4 0h8"/>',
    };
    return `<div class="theme-switch" role="radiogroup" aria-label="${labels.theme}" hidden data-theme>
      ${Object.entries(choices).map(([value, drawing]) => `<label class="theme-option" title="${labels[value]}">
        <input type="radio" name="theme" value="${value}" aria-label="${labels[value]}"${value === 'auto' ? ' checked' : ''}>
        <svg viewBox="0 0 24 24" aria-hidden="true">${drawing}</svg>
      </label>`).join('')}
    </div>`;
  }

  function footer() {
    return `<footer class="site-footer">
      <span>${name} · ${labels.location}</span>
      <a href="${href('/privacy/')}">${labels.privacy}</a>
    </footer>`;
  }

  function experiencePage() {
    const data = italian ? require('./cv-it.cjs') : englishExperience;
    function roleCard(role, index) {
      const themes = data.themes.filter(theme => role.themes[theme.id]);
      const department = role.id === 'digital-transformation';
      const organisation = department ? t('Department for Digital Transformation', 'Dipartimento per la trasformazione digitale') : role.organisation;
      return `<article class="experience-stop" id="experience-${role.id}" tabindex="-1">
        <div class="experience-date">
          <span>${escapeHTML(role.period)}</span>
          ${index === 0 ? `<span class="current-role">${t('Current role', 'Ruolo attuale')}</span>` : ''}
        </div>
        <span class="stop-point" aria-hidden="true"></span>
        <div class="experience-copy">
          <h2><a href="#experience-${role.id}">${escapeHTML(organisation)}</a></h2>
          ${department ? `<p class="organisation-detail">${t('Presidency of the Council of Ministers of Italy', 'Presidenza del Consiglio dei ministri')}</p>` : ''}
          <p class="role-title">${escapeHTML(role.title)}</p>
          <p class="experience-summary">${escapeHTML(role.summary)}</p>
          ${themes.length ? `<div class="role-themes">${themes.map(theme => `<span>${escapeHTML(theme.label)}</span>`).join('')}</div>` : ''}
          ${role.progression ? `<details class="role-progression"><summary>${t('Roles and progression', 'Ruoli e crescita professionale')}</summary><ol>
            ${role.progression.map(step => `<li><h3>${escapeHTML(step.title)}</h3><p class="note">${escapeHTML(step.period)}</p>${htmlList(step.contributions)}</li>`).join('')}
          </ol></details>` : ''}
          <details class="experience-details">
            <summary>${t('Explore this experience', 'Approfondisci l’esperienza')}</summary>
            ${htmlList(role.contributions)}
            ${role.tools.length ? `<p class="tools"><span>${t('Tools & methods', 'Strumenti e metodi')}</span> ${role.tools.map(escapeHTML).join(' · ')}</p>` : ''}
          </details>
        </div>
      </article>`;
    }
    const education = data.education.map(item => `<div class="education-item">
      <h3>${escapeHTML(item.title)}</h3><p class="note">${escapeHTML(item.period)}</p><p>${escapeHTML(item.detail)}</p>
    </div>`).join('');
    const certifications = data.certifications.map(item => item.date ? `${item.title} · ${item.date}` : item.title);
    return `${intro(t('Experience, <em class="word-teal">connected.</em>', 'Esperienza, <em class="word-teal">connessioni.</em>'),
      t('Working across technology, strategy and adoption.', 'Lavoro tra tecnologia, strategia e adozione.'),
      t('A path through the roles, decisions and systems behind my work.', 'I ruoli, le decisioni e i sistemi dietro il mio lavoro.'))}
      ${motionControl()}
      <div class="experience-graph">
        <svg class="experience-lines" aria-hidden="true"><path class="career-line"/></svg>
        ${data.roles.map(roleCard).join('')}
      </div>
      <div class="experience-foundation">
        <section>
          <h2>${t('Foundations in research.', 'Le basi nella ricerca.')}</h2>
          <p>${t('A mathematical background informs how I frame problems, question assumptions and work with models.', 'La formazione matematica guida il modo in cui definisco i problemi, metto alla prova le ipotesi e lavoro con i modelli.')}</p>
          <details><summary>${t('Education & research', 'Formazione e ricerca')}</summary>
            ${education}<p class="note">${escapeHTML(data.researchNote)}</p>
          </details>
          <details><summary>${t('Certifications earned', 'Certificazioni conseguite')}</summary>${htmlList(certifications)}</details>
        </section>
        <section class="experience-next">
          <h2>${t('Ideas into practice.', 'Dalle idee alla pratica.')}</h2>
          <p>${t('Personal projects explore agent workflows, knowledge systems and decision tools alongside my professional experience.', 'Nei miei progetti personali esploro flussi per agenti, sistemi di conoscenza e strumenti decisionali.')}</p>
          <a href="${href('/projects/')}">${t('Explore selected projects', 'Esplora i progetti')} →</a>
          <p class="note">${t('These are personal projects, separate from employer work.', 'I progetti personali sono distinti dalle attività svolte per i datori di lavoro.')}</p>
          <a href="${href('/contact/')}">${t('Discuss an idea or collaboration', 'Parliamo di un’idea o collaborazione')} →</a>
        </section>
      </div>`;
  }

  function projectsPage() {
    const categories = {
      wiki: t('Personal project · AI & knowledge', 'Progetto personale · AI e conoscenza'),
      geas: t('Personal project · Agent workflows', 'Progetto personale · Flussi per agenti'),
      openrisk: t('Personal project · Data product', 'Progetto personale · Prodotto dati'),
      finance: t('Personal project · Decision support', 'Progetto personale · Supporto alle decisioni'),
      jem: t('Personal experiment · Machine learning', 'Esperimento personale · Machine learning'),
      economic: t('Anonymous topic preview', 'Anteprima anonima'),
    };
    const projects = items.filter(item => item.type === 'Project')
      .map(item => ({ ...item, ...(italian ? italianProjects[item.id] : {}) }));
    const rows = projects.map(project => {
      const relatedEssays = items.filter(item => item.type === 'Article' && item.related === project.id);
      const title = escapeHTML(project.title);
      return `<article class="work-row" id="item-${project.id}" tabindex="-1">
        <h2>${title}</h2>
        <p class="project-context">${categories[project.id]}</p>
        <p class="project-summary">${escapeHTML(project.summary)}</p>
        ${project.contribution ? `<p class="project-contribution">${escapeHTML(project.contribution)}</p>` : ''}
        <div class="work-actions">
          <details><summary>${t('Project context', 'Contesto del progetto')}</summary>
            ${project.problem !== project.summary ? `<p class="contribution">${escapeHTML(project.problem)}</p>` : ''}
            <p class="contribution">${escapeHTML(project.result)}</p>
          </details>
          ${project.source ? externalLink(project.source, project.sourceName) : ''}
          ${relatedEssays.map(essay => externalLink(essay.source, t('Related essay: ' + essay.title, 'Leggi l’articolo su Errediemme'))).join('')}
          <a class="permalink" href="#item-${project.id}" aria-label="${t('Direct link to', 'Link diretto a')} ${title}">${t('Direct link', 'Link diretto')}</a>
        </div>
      </article>`;
    });
    return `${intro(t('Selected <em class="word-teal">projects.</em>', 'Progetti <em class="word-teal">selezionati.</em>'),
      t('Exploring AI, agents and data through hands-on projects.', 'Esploro AI, agenti e dati attraverso progetti pratici.'))}
      ${motionControl()}
      <div class="reading-family">
        <aside class="content-index">
          <p>${t('Explore the projects', 'Esplora i progetti')}</p>
          <nav aria-label="${t('Project index', 'Indice dei progetti')}">
            ${projects.map(project => `<a href="#item-${project.id}">${escapeHTML(project.title)}</a>`).join('')}
          </nav>
          <a href="${href('/experience/')}" class="index-return">${t('Explore professional experience', 'Esplora l’esperienza professionale')} →</a>
        </aside>
        <div class="reading family-content">
          ${rows.join('')}
          <div class="work-close">
            <p>${t('Interested in the technical choices, or what adoption could look like in your organisation?', 'Ti interessano le scelte tecniche o vuoi capire come adottare questi strumenti nella tua organizzazione?')}</p>
            <a href="${href('/contact/')}">${t('Start a conversation', 'Iniziamo a parlarne')} →</a>
          </div>
        </div>
      </div>`;
  }

  function contactPage() {
    const links = [
      { href: github, title: 'GitHub', label: t('Explore the code', 'Esplora il codice'), mark: 'code', external: true },
      { href: blog, title: 'Errediemme', label: t('Read on Substack', 'Leggi su Substack'), mark: 'blog', external: true },
      { href: href('/projects/'), title: labels.titles[2], label: t('Explore the projects', 'Esplora i progetti'), mark: 'projects' },
      { href: href('/experience/'), title: labels.titles[1], label: t('Explore the context', 'Esplora il percorso'), mark: 'experience' },
    ];
    return `<div class="contact-page">
      ${intro(t('Start a <em class="word-teal">conversation.</em>', 'Iniziamo a <em class="word-teal">parlarne.</em>'),
        t('AI, agents and data, from technical choices to organisational adoption.', 'AI, agenti e dati, dalle scelte tecniche all’adozione nelle organizzazioni.'))}
      ${motionControl()}
      <div class="contact-body">
        <div class="contact-primary">
          <a href="${linkedIn}" target="_blank" rel="noreferrer">
            ${icon('contact')} ${t('Connect on LinkedIn', 'Contattami su LinkedIn')} <span aria-hidden="true">↗</span>
          </a>
          <p>${t('For professional opportunities, collaborations or conversations about how organisations adopt AI.', 'Per opportunità professionali, collaborazioni o confronti sull’adozione dell’AI nelle organizzazioni.')}</p>
          <p class="note">${t('Based in Rome, Italy.', 'Vivo a Roma, in Italia.')}</p>
        </div>
        <div class="contact-links">
          ${links.map(link => `<a href="${link.href}"${link.external ? ' target="_blank" rel="noreferrer"' : ''}>
            <span class="contact-destination">${icon(link.mark)}${link.title}</span>
            <span>${link.label} <span aria-hidden="true">${link.external ? '↗' : '→'}</span></span>
          </a>`).join('')}
        </div>
      </div>
    </div>`;
  }

  function privacyPage() {
    return `${intro(labels.privacy, t('How this portfolio handles visits and preferences.', 'Come il portfolio gestisce le visite e le preferenze.'))}
      ${motionControl()}
      <div class="privacy-copy reading">
        <h2>${t('Hosting', 'Hosting')}</h2>
        <p>${t('GitHub Pages hosts this site. GitHub logs visitor IP addresses for security. See the', 'Il sito è ospitato su GitHub Pages. GitHub registra gli indirizzi IP dei visitatori per ragioni di sicurezza. Consulta la')}
          <a href="${privacyStatement}">${t('GitHub Privacy Statement', 'dichiarazione sulla privacy di GitHub')}</a>.</p>
        <h2>${t('Browser preferences', 'Preferenze del browser')}</h2>
        <p>${t('When you choose a theme or pause the animation, this site remembers your choice in your browser. You can remove these choices by clearing the site data in your browser settings.', 'Quando scegli un tema o metti in pausa l’animazione, il sito memorizza la scelta nel browser. Puoi rimuovere queste preferenze cancellando i dati del sito nelle impostazioni del browser.')}</p>
        <p>${t('The site uses no analytics, advertising cookies or embedded social widgets. External services apply their own policies when you follow a link.', 'Il sito non usa servizi di analisi delle visite, cookie pubblicitari o widget social incorporati. I servizi esterni applicano le proprie informative quando segui un link.')}</p>
        <h2>${t('Contact', 'Contatti')}</h2>
        <p>${t('For questions about this site or its privacy practices, contact Raul de Maio through', 'Per domande sul sito o sul trattamento dei dati, contatta Raul de Maio tramite')}
          <a href="${linkedIn}">LinkedIn</a>.</p>
      </div>`;
  }

  if (route === '/') {
    const entries = [
      { mark: 'experience', href: href('/experience/'), label: labels.titles[1], description: t('Roles and career progression', 'Ruoli e crescita professionale') },
      { mark: 'projects', href: href('/projects/'), label: labels.titles[2], description: t('Personal work in AI and data', 'Progetti personali su AI e dati') },
      { mark: 'blog', href: blog, label: 'Blog', description: 'Errediemme · Substack', external: true },
      { mark: 'contact', href: href('/contact/'), label: labels.titles[3], description: t('Start a conversation', 'Iniziamo a parlarne') },
    ];
    return `<div class="stage">
      <canvas id="field" aria-hidden="true"></canvas>
      <header>
        <a class="signature" href="${href('/')}">${name}</a>
        <div class="controls"><button hidden data-motion>${labels.motion}</button>${themeControl()}${languageLink(page)}</div>
      </header>
      <main id="content" tabindex="-1">
        <div class="identity">
          <h1>${t('<em class="word-teal">AI, agents</em> and data.<br>Connecting strategy<br class="desktop-break"> and <em class="word-warm">delivery.</em>',
            '<em class="word-teal">AI, agenti</em> e dati.<br>Dalla strategia<br class="desktop-break"> alla <em class="word-warm">realizzazione.</em>')}</h1>
          <p>${t('I lead a data science team and build models, data platforms and workflows for AI agents. My background is in applied mathematics.', 'Coordino un team di data science e sviluppo modelli, piattaforme dati e flussi per agenti AI. Ho una formazione in matematica applicata.')}</p>
        </div>
        <nav id="entries" aria-label="${labels.sections}">
          ${entries.map(entry => `<a class="entry ${entry.mark}" href="${entry.href}"${entry.external ? ' target="_blank" rel="noreferrer"' : ''}>
            ${icon(entry.mark)}<span>${entry.label} <span aria-hidden="true">${entry.external ? '↗' : '→'}</span><small>${entry.description}</small></span>
          </a>`).join('')}
        </nav>
      </main>
      ${footer()}
    </div>`;
  }

  const links = [
    { route: '/experience/', label: labels.titles[1] },
    { route: '/projects/', label: labels.titles[2] },
    { route: blog, label: 'Blog ↗', external: true },
    { route: '/contact/', label: labels.titles[3] },
  ];
  const render = { '/experience/': experiencePage, '/projects/': projectsPage, '/contact/': contactPage, '/privacy/': privacyPage };
  return `<div class="reader-page has-animated-field">
    <header class="reader-bar">
      <a class="signature" href="${href('/')}">${name}</a>
      <nav class="section-nav" aria-label="${labels.sections}">
        ${links.map(link => `<a href="${link.external ? link.route : href(link.route)}"${link.route === route ? ' aria-current="page"' : ''}${link.external ? ' target="_blank" rel="noreferrer"' : ''}>${link.label}</a>`).join('')}
      </nav>
      <div class="reader-actions">
        <a href="${href('/')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m7-7-7 7 7 7"/></svg>${labels.home}</a>
        ${themeControl()}${languageLink(page)}
      </div>
    </header>
    <canvas id="reader-field" aria-hidden="true"></canvas>
    <main id="reader-body" aria-labelledby="reader-title">${render[route]()}</main>
    ${footer()}
  </div>`;
}

module.exports = { renderPage };

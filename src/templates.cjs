const items = require('./data.js');
const englishExperience = require('./cv-data.js');
const italianProjects = require('./projects-it.cjs');
const { text, pathFor, name, blog } = require('./text.cjs');
const {
  icon, escapeHTML, htmlList, intro, externalLink, languageLink, themeControl, motionButton, disclosure,
} = require('./components.cjs');

const linkedIn = 'https://www.linkedin.com/in/rauldemaio/';
const github = 'https://github.com/radema';
const privacyStatement = 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement';

function renderPage(page) {
  const { lang, route } = page;
  const labels = text[lang];
  const italian = lang === 'it';
  const t = (en, it) => italian ? it : en;
  const href = path => pathFor(lang, path);

  function motionControl() {
    return `<div class="reader-motion-control" hidden>${motionButton(labels.motion)}</div>`;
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
          ${disclosure(t('Explore this experience', 'Approfondisci l’esperienza'),
            htmlList(role.contributions) + (role.tools.length
              ? `<p class="tools"><span>${t('Tools & methods', 'Strumenti e metodi')}</span> ${role.tools.map(escapeHTML).join(' · ')}</p>`
              : ''), 'experience-details')}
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
          ${disclosure(t('Education & research', 'Formazione e ricerca'),
            `${education}<p class="note">${escapeHTML(data.researchNote)}</p>`)}
          ${disclosure(t('Certifications earned', 'Certificazioni conseguite'), htmlList(certifications))}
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
          ${disclosure(t('Project context', 'Contesto del progetto'), `
            ${project.problem !== project.summary ? `<p class="contribution">${escapeHTML(project.problem)}</p>` : ''}
            <p class="contribution">${escapeHTML(project.result)}</p>
          `)}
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
        <div class="controls">${motionButton(labels.motion)}${themeControl(labels)}${languageLink(page)}</div>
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
        <section class="home-approach" id="approach" aria-labelledby="approach-title">
          <h2 id="approach-title">${t('How I work', 'Come lavoro')}</h2>
          <div>
            <p>${t('I work on data and agents as part of the same strategy. I start with the decision or process we want to improve, then define what reliable data and a good result look like. On OpenRisk, I set the criteria for valid routes and delegated their implementation to an agent.',
              'Lavoro su dati e agenti come parti della stessa strategia. Parto dalla decisione o dal processo che vogliamo migliorare, poi definisco quali dati sono affidabili e come riconoscere un buon risultato. In OpenRisk ho stabilito i criteri di validità dei percorsi e ne ho affidato l’implementazione a un agente.')}
              ${externalLink('https://errediemme.substack.com/p/vibe-coding-a-data-product', t('OpenRisk case study', 'Il caso OpenRisk'))}</p>
            <p>${t('Keeping agents reliable takes data science. It means designing evaluations around real cases, analysing where agents fail, and testing whether changes actually improve the results.',
              'Mantenere gli agenti affidabili richiede competenze di data science. Significa progettare valutazioni su casi reali, analizzare dove gli agenti sbagliano e verificare se le modifiche migliorano davvero i risultati.')}</p>
            <p>${t('AI governance is central to that work. As agents take on more of a process, teams need to agree on what agents can decide, who is accountable for the results and who acts when an evaluation exposes a problem.',
              'La governance dell’AI è centrale in questo lavoro. Man mano che gli agenti assumono un ruolo più ampio nei processi, i team devono decidere che cosa possono fare in autonomia, chi risponde dei risultati e chi interviene quando una valutazione fa emergere un problema.')}
              ${externalLink('https://errediemme.substack.com/p/le-organizzazioni-che-verranno-il', t('Read about AI adoption', 'Leggi sull’adozione dell’AI'))}</p>
          </div>
        </section>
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
        ${themeControl(labels)}${languageLink(page)}
      </div>
    </header>
    <canvas id="reader-field" aria-hidden="true"></canvas>
    <main id="reader-body" aria-labelledby="reader-title">${render[route]()}</main>
    ${footer()}
  </div>`;
}

module.exports = { renderPage };

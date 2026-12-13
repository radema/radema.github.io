const items = require('./data.js');
const experienceData = require('./cv-data.js');

const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const htmlList = list => `<ul>${list.map(text => `<li>${escapeHTML(text)}</li>`).join('')}</ul>`;
function intro(title, lead, note='') {
 return `<div class="reading page-intro"><h1 id="reader-title" tabindex="-1">${title}</h1><p class="lead">${lead}</p>${note ? `<p class="note">${note}</p>` : ''}</div>`;
}
function experienceStop(role, index) {
 const themes = experienceData.themes.filter(theme => role.themes[theme.id]);
 return `<article class="experience-stop" id="experience-${role.id}" tabindex="-1">
  <div class="experience-date"><span>${escapeHTML(role.period)}</span>${index === 0 ? '<span class="current-role">Current role</span>' : ''}</div>
  <span class="stop-point" aria-hidden="true"></span>
  <div class="experience-copy">
   <h2 tabindex="-1"><a href="#experience-${role.id}">${escapeHTML(role.id === 'digital-transformation' ? 'Department for Digital Transformation' : role.organisation)}</a></h2>${role.id === 'digital-transformation' ? '<p class="organisation-detail">Presidency of the Council of Ministers of Italy</p>' : ''}
   <p class="role-title">${escapeHTML(role.title)}</p>
   <p class="experience-summary">${escapeHTML(role.summary)}</p>
   ${themes.length ? `<div class="role-themes" aria-label="Themes in this experience">${themes.map(theme => `<span>${escapeHTML(theme.label)}</span>`).join('')}</div>` : ''}
   ${role.progression ? `<details class="role-progression"><summary>Roles and progression</summary><ol>${role.progression.map(step => `<li><h3>${escapeHTML(step.title)}</h3><p class="note">${escapeHTML(step.period)}</p>${htmlList(step.contributions)}</li>`).join('')}</ol></details>` : ''}
   <details class="experience-details"><summary>Explore this experience</summary>
    ${htmlList(role.contributions)}
    ${role.tools.length ? `<p class="tools"><span>Tools & methods</span> ${role.tools.map(escapeHTML).join(' · ')}</p>` : ''}
   </details>
  </div>
 </article>`;
}
function motionControl() {
 return '<div class="reader-motion-control" hidden><button hidden data-motion aria-pressed="false">Pause motion</button></div>';
}
function experiencePage() {
 return `${intro('Experience, <em class="word-teal">connected.</em>', 'Working across technology, strategy and adoption.', 'A path through the roles, decisions and systems behind my work.')}
 ${motionControl()}
 <div class="experience-graph"><svg class="experience-lines" aria-hidden="true"><path class="career-line"/></svg>
  ${experienceData.roles.map(experienceStop).join('')}
 </div>
 <div class="experience-foundation">
  <section><h2>Foundations in research.</h2><p>A mathematical background informs how I frame problems, question assumptions and work with models.</p><details><summary>Education & research</summary>${experienceData.education.map(item => `<div class="education-item"><h3>${escapeHTML(item.title)}</h3><p class="note">${escapeHTML(item.period)}</p><p>${escapeHTML(item.detail)}</p></div>`).join('')}<p class="note">${escapeHTML(experienceData.researchNote)}</p></details><details><summary>Certifications earned</summary><ul>${experienceData.certifications.map(item => `<li>${escapeHTML(item.title)}${item.date ? ` · ${escapeHTML(item.date)}` : ''}</li>`).join('')}</ul></details></section>
  <section class="experience-next"><h2>Ideas into practice.</h2><p>Personal projects explore agent workflows, knowledge systems and decision tools alongside my professional experience.</p><a href="/projects/">Explore selected projects →</a><p class="note">These are personal projects, separate from employer work.</p><a href="/contact/">Discuss an idea or collaboration →</a></section>
 </div>`;
}
const projectCategories = {
  wiki: 'Personal project · AI & knowledge',
  geas: 'Personal project · Agent workflows',
  openrisk: 'Personal project · Data product',
  finance: 'Personal project · Decision support',
  jem: 'Personal experiment · Machine learning',
  economic: 'Anonymous topic preview',
};

function projectRow(project) {
  const title = escapeHTML(project.title);
  const relatedEssays = items.filter(item => item.type === 'Article' && item.related === project.id);
  return `<article class="work-row" id="item-${project.id}" tabindex="-1">
    <h2 tabindex="-1">${title}</h2>
    <p class="project-context">${projectCategories[project.id]}</p>
    <p class="project-summary">${escapeHTML(project.summary)}</p>
    ${project.contribution ? `<p class="project-contribution">${escapeHTML(project.contribution)}</p>` : ''}
    <div class="work-actions">
      <details>
        <summary>Project context</summary>
        ${project.problem !== project.summary ? `<p class="contribution">${escapeHTML(project.problem)}</p>` : ''}
        <p class="contribution">${escapeHTML(project.result)}</p>
      </details>
      ${project.source ? externalLink(project.source, project.sourceName) : ''}
      ${relatedEssays.map(essay => externalLink(essay.source, 'Related essay: ' + essay.title)).join('')}
      <a class="permalink" href="#item-${project.id}" aria-label="Direct link to ${title}">Direct link</a>
    </div>
  </article>`;
}

function externalLink(url, label) {
  return `<a href="${escapeHTML(url)}" target="_blank" rel="noreferrer">${escapeHTML(label)} <span aria-hidden="true">↗</span></a>`;
}

function projectsPage() {
  const projects = items.filter(item => item.type === 'Project');
  return `${intro('Selected <em class="word-teal">projects.</em>', 'Exploring AI, agents and data through hands-on projects.', 'Personal projects and experiments: a space to build, question and learn.')}
    ${motionControl()}
    <div class="reading-family">
      <aside class="content-index">
        <p>Explore the projects</p>
        <nav aria-label="Project index">
          ${projects.map(project => `<a href="#item-${project.id}">${escapeHTML(project.title)}</a>`).join('')}
        </nav>
        <a href="/experience/" class="index-return">Explore professional experience →</a>
      </aside>
      <div class="reading family-content">
        ${projects.map(projectRow).join('')}
        <div class="work-close">
          <p>Interested in the technical choices, or what adoption could look like in your organisation?</p>
          <a href="/contact/">Start a conversation →</a>
        </div>
      </div>
    </div>`;
}

function contactPage() {
  const links = [
    { href: 'https://github.com/radema', title: 'GitHub', label: 'Explore the code', external: true },
    { href: 'https://errediemme.substack.com/', title: 'Errediemme', label: 'Read on Substack', external: true },
    { href: '/projects/', title: 'Projects', label: 'Explore the projects' },
    { href: '/experience/', title: 'Experience', label: 'Explore the context' },
  ];
  return `<div class="contact-page">
    ${intro('Start a <em class="word-teal">conversation.</em>', 'AI, agents and data — from technical choices to organisational adoption.')}
    ${motionControl()}
    <div class="contact-body">
      <div class="contact-primary">
        ${externalLink('https://www.linkedin.com/in/rauldemaio/', 'Connect on LinkedIn')}
        <p>For an exchange of ideas, a collaboration, or a conversation about AI strategy and adoption.</p>
        <p class="note">Based in Rome, Italy.</p>
      </div>
      <div class="contact-links">
        ${links.map(({ href, title, label, external }) => `<a href="${href}"${external ? ' target="_blank" rel="noreferrer"' : ''}>
          <span>${title}</span><span>${label} <span aria-hidden="true">${external ? '↗' : '→'}</span></span>
        </a>`).join('')}
      </div>
    </div>
  </div>`;
}

function homePage() {
  return `<div class="stage"><canvas id="field" aria-hidden="true"></canvas>
<header><a class="signature" href="/">Raul de Maio</a><div class="controls"><button hidden data-motion aria-pressed="false">Pause motion</button><button hidden data-theme>Dark theme</button></div></header>
<main id="content" tabindex="-1"><div class="identity"><h1><em class="word-teal">AI, agents</em> and data.<br>Connecting strategy<br class="desktop-break"> and <em class="word-warm">delivery.</em></h1><p><span>Hands-on exploration and development, with a focus on strategy, adoption and organisational impact.</span></p></div>
<nav id="entries" aria-label="Explore sections">
<a class="entry journey" href="/experience/"><span class="mark" aria-hidden="true"><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="11"/><path d="m21 11-3 7-7 3 3-7Z"/></svg></span><span>Experience <span aria-hidden="true">→</span><small>Roles and career progression</small></span></a>
<a class="entry work" href="/projects/"><span class="mark" aria-hidden="true"><svg viewBox="0 0 32 32" aria-hidden="true"><rect x="5" y="10" width="22" height="16" rx="2"/><path d="M11 10V6h10v4M5 16c7 5 15 5 22 0M16 17v5"/></svg></span><span>Projects <span aria-hidden="true">→</span><small>Personal work in AI and data</small></span></a>
<a class="entry writing" href="https://errediemme.substack.com/" target="_blank" rel="noreferrer"><span class="mark" aria-hidden="true"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="m8 20-2 7 7-2L27 11l-5-5Z M19 9l5 5M8 20l5 5"/></svg></span><span>Blog <span aria-hidden="true">↗</span><small>Errediemme · Substack</small></span></a>
<a class="entry contact" href="/contact/"><span class="mark" aria-hidden="true"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M7 6h18a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H14l-7 5v-5H7a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z M11 12h10M11 17h7"/></svg></span><span>Contact <span aria-hidden="true">→</span><small>Start a conversation</small></span></a>
</nav></main>
<footer><span class="experiment">Raul de Maio · Rome, Italy</span><span id="motion-state" hidden role="status">Field in motion</span></footer>
</div>`;
}

module.exports = { homePage, experiencePage, projectsPage, contactPage };

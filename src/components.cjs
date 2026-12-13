const { pathFor } = require('./text.cjs');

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
  return `<a class="language-link utility-control" href="${pathFor(alternate, page.route)}" lang="${alternate}"
    hreflang="${alternate}" aria-label="${alternate.toUpperCase()} · ${label}" title="${label}">
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z"/>
    </svg>
    <span aria-hidden="true">${alternate.toUpperCase()}</span>
  </a>`;
}

function themeControl(labels) {
  const choices = {
    light: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',
    dark: '<path d="M20.5 15.1A8.8 8.8 0 0 1 8.9 3.5 8.8 8.8 0 1 0 20.5 15.1Z"/>',
    auto: '<rect x="3" y="4" width="18" height="13" rx="1.5"/><path d="M12 17v4m-4 0h8"/>',
  };
  return `<div class="theme-switch utility-control" role="radiogroup" aria-label="${labels.theme}" hidden data-theme>
    ${Object.entries(choices).map(([value, drawing]) => `<label class="theme-option" title="${labels[value]}">
      <input type="radio" name="theme" value="${value}" aria-label="${labels[value]}"${value === 'auto' ? ' checked' : ''}>
      <svg viewBox="0 0 24 24" aria-hidden="true">${drawing}</svg>
    </label>`).join('')}
  </div>`;
}

function motionButton(label) {
  return `<button hidden data-motion>${escapeHTML(label)}</button>`;
}

function disclosure(label, content, className = '') {
  return `<details${className ? ` class="${className}"` : ''}>
    <summary>${escapeHTML(label)}</summary>
    ${content}
  </details>`;
}

module.exports = { icon, escapeHTML, htmlList, intro, externalLink, languageLink, themeControl, motionButton, disclosure };

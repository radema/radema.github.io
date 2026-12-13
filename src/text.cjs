const text = {
  en: {
    skip: 'Skip to content', home: 'Home', sections: 'Sections', privacy: 'Privacy',
    motion: 'Pause animation', resume: 'Resume animation', reduced: 'Reduced motion',
    theme: 'Color theme', dark: 'Dark', light: 'Light', auto: 'Auto', location: 'Rome, Italy',
    titles: ['AI, agents and data', 'Experience', 'Projects', 'Contact', 'Privacy'],
    descriptions: [
      'Raul de Maio connects hands-on work in AI, agents and data with strategy, adoption and delivery.',
      'Explore Raul de Maio’s career across AI, data and digital transformation, including roles, progression, research and education.',
      'Explore Raul de Maio’s personal work in agent workflows, knowledge systems, healthcare accessibility and decision support.',
      'Connect with Raul de Maio about professional opportunities, AI strategy and adoption, or collaboration.',
      'How this portfolio stores preferences and how GitHub Pages handles visits.',
    ],
  },
  it: {
    skip: 'Vai al contenuto', home: 'Home', sections: 'Sezioni', privacy: 'Privacy',
    motion: 'Pausa animazione', resume: 'Riprendi animazione', reduced: 'Movimento ridotto',
    theme: 'Tema', dark: 'Scuro', light: 'Chiaro', auto: 'Auto', location: 'Roma, Italia',
    titles: ['AI, agenti e dati', 'Esperienza', 'Progetti', 'Contatti', 'Privacy'],
    descriptions: [
      'Raul de Maio lavora con AI, agenti e dati, dalla strategia all’adozione e alla realizzazione.',
      'Il percorso di Raul de Maio tra AI, dati e trasformazione digitale, con ruoli, crescita professionale, ricerca e formazione.',
      'I progetti personali di Raul de Maio su agenti AI, sistemi di conoscenza, accessibilità sanitaria e strumenti decisionali.',
      'Contatta Raul de Maio per opportunità professionali, collaborazioni, strategia e adozione dell’AI.',
      'Come il portfolio memorizza le preferenze e come GitHub Pages gestisce le visite.',
    ],
  },
};

const paths = ['/', '/experience/', '/projects/', '/contact/', '/privacy/'];
const site = 'https://radema.github.io';
const name = 'Raul de Maio';
const blog = 'https://errediemme.substack.com/';

function pathFor(lang, path) {
  return lang === 'it' ? '/it' + path : path;
}

module.exports = { text, paths, pathFor, site, name, blog };

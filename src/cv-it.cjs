const english = require('./cv-data.js');

const roles = {
  openeconomics: {
    title: 'Responsabile data science',
    period: 'set 2024–oggi',
    summary: 'Sviluppo strumenti e competenze per l’analisi economica e la modellazione a supporto delle decisioni nel settore pubblico. Coordino un team di data science di 4–5 persone.',
    contributions: [
      'Ho realizzato un lakehouse su Databricks per analisi, dashboard, livelli semantici e flussi di lavoro con agenti.',
      'Ho guidato lo sviluppo di modelli di impatto economico a livello comunale per 63 settori e di un motore di analisi costi-benefici reso disponibile tramite MLflow e un’API.',
      'Ho introdotto agenti IA per lo sviluppo software con revisioni obbligatorie e una metrica di affidabilità. Ho realizzato un data warehouse per gli indicatori chiave di un’amministrazione regionale e uno strumento per simulare scenari di allocazione delle risorse nell’ambito delle politiche dell’UE.'
    ],
    tools: ['Databricks', 'MLflow', 'API', 'Agenti IA per lo sviluppo software'],
    themes: {
      agents: 'Ho introdotto agenti IA per lo sviluppo software con revisioni obbligatorie e una metrica di affidabilità.',
      production: 'Ho guidato lo sviluppo di modelli di impatto economico a livello comunale per 63 settori e di un motore di analisi costi-benefici reso disponibile tramite MLflow e un’API.',
      foundations: 'Ho realizzato un lakehouse su Databricks per analisi, dashboard, livelli semantici e agenti.',
      adoption: 'Ho realizzato un data warehouse per gli indicatori chiave di un’amministrazione regionale e uno strumento per simulare scenari di allocazione delle risorse nell’ambito delle politiche dell’UE.'
    }
  },
  igenius: {
    title: 'Responsabile dell’analisi delle prestazioni',
    period: 'set 2023–ago 2024',
    summary: 'Ho coordinato un piccolo team di analisi e sviluppato strumenti di business intelligence e di analisi della clientela per Sales e Customer Success.',
    contributions: [
      'Ho realizzato la business intelligence aziendale su BigQuery e Looker Studio per Sales e Customer Success.',
      'Ho sviluppato analisi di segmentazione e coinvolgimento della clientela e modelli dei dati dei clienti a supporto delle iniziative sugli utenti attivi mensili.'
    ],
    themes: {
      foundations: 'Ho realizzato la business intelligence aziendale su BigQuery e Looker Studio e sviluppato modelli dei dati dei clienti per l’analisi della clientela.',
      adoption: 'Ho supportato Sales e Customer Success con report, segmentazione e analisi del coinvolgimento della clientela.'
    }
  },
  'digital-transformation': {
    title: 'Data steward e analista dati',
    period: 'apr 2022–ago 2023',
    summary: 'Ho contribuito alla pianificazione e al monitoraggio del Piano nazionale di ripresa e resilienza (PNRR), anche per un portafoglio di finanziamenti da 3 miliardi di euro. Ho coordinato con le parti interessate le esigenze relative a indicatori chiave e report.',
    contributions: [
      'Ho contribuito alla pianificazione e al monitoraggio di finanziamenti PNRR per un totale di 3 miliardi di euro.',
      'Ho coordinato con le parti interessate i requisiti relativi a indicatori chiave e report e ho affiancato il Product Owner di una piattaforma di monitoraggio.',
      'Ho promosso un archivio automatizzato di dati aperti e attività di marketing digitale.'
    ],
    themes: {
      adoption: 'Ho contribuito alla pianificazione di un portafoglio di finanziamenti PNRR da 3 miliardi di euro, collaborato con le parti interessate e promosso iniziative sui dati aperti e sul marketing digitale.'
    }
  },
  iconsulting: {
    title: 'Analisi aziendale · Da esperto a responsabile di team',
    period: 'nov 2018–mar 2022',
    summary: 'Dalla consulenza in analisi aziendale sono passato alla guida di un team, lavorando su analisi per la manifattura, i trasporti e le vendite.',
    contributions: [
      'Come responsabile di team ho coordinato cinque colleghi junior su tre progetti.',
      'Ho guidato lo sviluppo di modelli per il settore manifatturiero e quello ferroviario per stimare ritardi all’arrivo e probabilità di guasto. Ho ottimizzato e messo in produzione un sistema di allerta per i focolai di COVID-19.',
      'Ho definito tre nuovi filoni progettuali per un cliente già acquisito, per un valore superiore a 150.000 euro e in crescita del 100% rispetto all’anno precedente.'
    ],
    themes: {
      production: 'Ho guidato lo sviluppo di modelli per il settore manifatturiero e quello ferroviario per stimare ritardi all’arrivo e probabilità di guasto. Ho ottimizzato e messo in produzione un sistema di allerta per i focolai di COVID-19.',
      foundations: 'Ho progettato un data mart dimensionale fino a 1 TB, con oltre 10 tabelle dei fatti e 20 dimensioni. Il processo ETL in SQL e SAS ha ridotto del 60% i tempi di elaborazione.'
    },
    progression: [
      {
        title: 'Responsabile del team di analisi aziendale',
        period: 'nov 2021–mar 2022',
        contributions: ['Ho coordinato cinque colleghi junior su tre progetti.']
      },
      {
        title: 'Consulente senior di analisi aziendale',
        period: 'gen 2021–ott 2021',
        contributions: [
          'Ho guidato le attività di prevendita e verifica di fattibilità. Ho definito tre nuovi filoni progettuali per un cliente già acquisito, per un valore superiore a 150.000 euro e in crescita del 100% rispetto all’anno precedente.',
          'Ho ottimizzato e messo in produzione un sistema di allerta per i focolai di COVID-19 basato sull’apprendimento automatico.'
        ]
      },
      {
        title: 'Consulente di analisi aziendale',
        period: 'set 2019–dic 2020',
        contributions: [
          'Ho realizzato modelli e report per 100 responsabili delle vendite e degli account di un birrificio globale. Ho affiancato due colleghi nel loro sviluppo professionale.',
          'Ho sviluppato sistemi di rilevamento di anomalie, violazioni della sicurezza della posta elettronica e frodi a partire da oltre 3 TB di log.',
          'Ho realizzato un prototipo per rilevare segnali di stress nelle comunicazioni di oltre 200 controllori del traffico aereo. Il sistema è rimasto allo stadio di prototipo.'
        ]
      },
      {
        title: 'Esperto di analisi aziendale',
        period: 'nov 2018–ago 2019',
        contributions: [
          'Ho progettato un data mart dimensionale fino a 1 TB, con oltre 10 tabelle dei fatti e 20 dimensioni.',
          'Il processo ETL in SQL e SAS ha ridotto del 60% i tempi di elaborazione. L’automazione in Python ha ridotto fino all’85% il tempo dedicato alle attività ripetitive nei flussi di lavoro interessati.'
        ]
      }
    ]
  },
  sapienza: {
    title: 'Ricercatore di dottorato',
    period: 'nov 2015–ott 2018',
    summary: 'Ho svolto ricerca sulla modellazione multiscala del traffico, sui giochi di campo medio e sui metodi di clustering basati sull’apprendimento automatico. Ho svolto attività di supporto alla didattica e tutorato in analisi matematica per studenti di ingegneria.',
    contributions: [
      'Ho pubblicato più di sette articoli scientifici e presentato i risultati in oltre dieci conferenze.',
      'Ho svolto attività di supporto alla didattica e tutorato in analisi matematica per i corsi di ingegneria.'
    ],
    tools: ['Modellazione matematica', 'Apprendimento automatico']
  }
};

module.exports = {
  themes: [
    { id: 'agents', label: 'IA e flussi di lavoro con agenti', description: 'Uso di agenti IA per lo sviluppo software in flussi di lavoro con revisioni e verifiche esplicite di qualità e affidabilità.' },
    { id: 'production', label: 'Modelli in produzione', description: 'Sviluppo di modelli analitici e strumenti decisionali integrati nei servizi operativi e accessibili agli utenti.' },
    { id: 'foundations', label: 'Infrastrutture e modelli dati', description: 'Realizzazione di piattaforme dati, modelli e livelli di reportistica a supporto di analisi affidabili.' },
    { id: 'adoption', label: 'Strategia e adozione', description: 'Allineamento del lavoro di analisi alle priorità dell’organizzazione, alle esigenze delle parti interessate e all’uso concreto.' }
  ],
  roles: english.roles.map(role => ({ ...role, ...roles[role.id] })),
  education: [
    { title: 'Laurea magistrale in matematica applicata, con lode — Sapienza University of Rome', period: '2013–2015', detail: 'Tesi sulla modellazione multiscala del traffico. Scambio Erasmus presso Technical University of Munich, ott 2014–mar 2015.' },
    { title: 'Laurea triennale in matematica, con lode — Sapienza University of Rome', period: '2010–2013', detail: 'Corso di laurea triennale in matematica.' }
  ],
  certifications: [
    { title: 'AWS Certified Machine Learning – Specialty', date: 'dic 2023' },
    { title: 'Neo4j Certified Professional', date: 'giu 2020' },
    { title: 'Certificazioni RapidMiner in apprendimento automatico, ingegneria dei dati e amministrazione' },
    { title: 'Google Project Management Certificate — Coursera' }
  ],
  researchNote: 'La ricerca sui modelli multiscala del traffico, sui giochi di campo medio e sui metodi di clustering basati sull’apprendimento automatico ha portato a più di sette articoli scientifici e a presentazioni in oltre dieci conferenze.'
};

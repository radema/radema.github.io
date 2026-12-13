const experienceData={
  themes:[
    {id:'agents',label:'AI & agent workflows',description:'Applying AI coding agents within reviewed workflows, with explicit quality and trust checks.'},
    {id:'production',label:'Models in production',description:'Building analytical models and decision tools that connect to operational services and users.'},
    {id:'foundations',label:'Data foundations',description:'Creating data platforms, models and reporting layers that support reliable analysis.'},
    {id:'adoption',label:'Strategy & adoption',description:'Connecting analytical work with organisational priorities, stakeholders and practical use.'}
  ],
  roles:[
    {
      id:'openeconomics',organisation:'OpenEconomics',title:'Data Science Manager',period:'Sep 2024–Present',
      summary:'I build data and modelling capabilities for economic analysis and public-sector decision support, and manage a data science team of 4–5 people.',
      contributions:[
        'Built a Databricks lakehouse spanning analytics, dashboards, semantic layers and agent workflows.',
        'Led municipal economic impact models covering 63 sectors and a cost-benefit engine delivered through MLflow and an API.',
        'Introduced AI coding agents with review gates and a trust metric; delivered a KPI data warehouse for a regional government and a scenario tool for EU policy allocations.'
      ],
      tools:['Databricks','MLflow','APIs','AI coding agents'],
      themes:{
        agents:'Introduced AI coding agents with review gates and a trust metric.',
        production:'Led 63-sector municipal impact models and a cost-benefit engine delivered through MLflow and an API.',
        foundations:'Built a Databricks lakehouse for analytics, dashboards, semantic layers and agents.',
        adoption:'Delivered a KPI data warehouse for a regional government and a scenario tool for EU policy allocations.'
      }
    },
    {
      id:'igenius',organisation:'iGenius',title:'Performance Analytics Manager',period:'Sep 2023–Aug 2024',
      summary:'Led a small analytics team and developed business intelligence and customer analytics capabilities for Sales and Customer Success.',
      contributions:[
        'Built company BI on BigQuery and Looker Studio for Sales and Customer Success.',
        'Developed customer segmentation and engagement analysis, and client data models supporting monthly active user initiatives.'
      ],
      tools:['BigQuery','Looker Studio'],
      themes:{
        foundations:'Built company BI on BigQuery and Looker Studio, alongside client data models for customer analysis.',
        adoption:'Supported Sales and Customer Success with reporting, segmentation and engagement analysis.'
      }
    },
    {
      id:'digital-transformation',organisation:'Department for Digital Transformation, Presidency of the Council of Ministers of Italy',title:'Data Steward and Analytics',period:'Apr 2022–Aug 2023',
      summary:'Supported planning and monitoring for Italy’s National Recovery and Resilience Plan (PNRR), including a funding portfolio of €3 billion. Coordinated KPI and reporting needs with stakeholders.',
      contributions:[
        'Supported planning and monitoring activities for PNRR funding totalling €3 billion.',
        'Coordinated KPI and reporting requirements with stakeholders and supported the Product Owner of a monitoring platform.',
        'Promoted an automated open-data repository and digital marketing activities.'
      ],
      tools:[],
      themes:{
        adoption:'Supported planning for a €3 billion PNRR funding portfolio, worked with stakeholders and promoted open-data and digital-marketing initiatives.'
      }
    },
    {
      id:'iconsulting',organisation:'Iconsulting',title:'Business Analytics · Expert to Team Leader',period:'Nov 2018–Mar 2022',
      summary:'Progressed from business analytics consulting to team leadership, working across manufacturing, transport and commercial analytics.',
      contributions:[
        'Coordinated five junior colleagues across three projects as Team Leader.',
        'Led manufacturing and rail models estimating arrival delays and failure probability; optimised and deployed COVID-19 outbreak alerting.',
        'Defined three new project streams worth more than €150,000 for an existing customer, a 100% increase over the prior year.'
      ],
      tools:['SQL Server','Power BI','SSRS','TensorFlow','RapidMiner','Hive','Oracle Data Science','Python','SAS'],
      themes:{
        production:'Led manufacturing and rail models estimating arrival delays and failure probability; optimised and deployed COVID-19 outbreak alerting.',
        foundations:'Designed a dimensional data mart with more than 10 fact tables and 20 dimensions, up to 1 TB; SQL/SAS ETL reduced processing time by 60%.'
      },
      progression:[
        {title:'Business Analytics Team Leader',period:'Nov 2021–Mar 2022',contributions:['Coordinated five junior colleagues across three projects.']},
        {title:'Business Analytics Senior Consultant',period:'Jan 2021–Oct 2021',contributions:['Led presales and proof-of-concept work; defined three new project streams worth more than €150,000 for an existing customer, a 100% increase over the prior year.','Optimised and deployed COVID-19 outbreak machine-learning alerting.']},
        {title:'Business Analytics Consultant',period:'Sep 2019–Dec 2020',contributions:['Built models and reporting for 100 sales and account managers at a global brewery; mentored two colleagues.','Developed anomaly, email-breach and fraud detection from more than 3 TB of logs.','Prototyped stress detection in communications for more than 200 flight controllers; this was a prototype, not a deployed system.']},
        {title:'Business Analytics Expert',period:'Nov 2018–Aug 2019',contributions:['Designed a dimensional data mart with more than 10 fact tables and 20 dimensions, up to 1 TB.','SQL/SAS ETL reduced processing time by 60%; Python automation reduced repetitive workflow time by up to 85% in the relevant bounded workflows.']}
      ]
    },
    {
      id:'sapienza',organisation:'Sapienza University of Rome',title:'PhD Graduate Researcher',period:'Nov 2015–Oct 2018',
      summary:'Conducted research in multiscale traffic modelling, mean field games and machine-learning clustering. Provided teaching and tutoring support in mathematical analysis for engineering students.',
      contributions:[
        'Published more than seven research papers and presented at more than ten conferences.',
        'Provided teaching and tutoring support in mathematical analysis for engineering courses.'
      ],
      tools:['Mathematical modelling','Machine learning'],
      themes:{}
    }
  ],
  education:[
    {title:'MSc in Applied Mathematics, honours — Sapienza University of Rome',period:'2013–2015',detail:'Thesis on multiscale traffic modelling. Erasmus exchange at Technical University of Munich, Oct 2014–Mar 2015.'},
    {title:'BSc in Mathematics, honours — Sapienza University of Rome',period:'2010–2013',detail:'Undergraduate degree in Mathematics.'}
  ],
  certifications:[
    {title:'AWS Certified Machine Learning – Specialty',date:'Dec 2023'},
    {title:'Neo4j Certified Professional',date:'Jun 2020'},
    {title:'RapidMiner certifications: Machine Learning, Data Engineering and Administration'},
    {title:'Google Project Management Certificate — Coursera'}
  ],
  researchNote:'Research in multiscale traffic models, mean field games and machine-learning clustering produced more than seven papers and presentations at more than ten conferences.'
};
module.exports = experienceData;

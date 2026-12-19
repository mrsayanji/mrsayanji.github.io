/* =====================================================================
   CONTENT FILE — the only file you need to edit.
   ---------------------------------------------------------------------
   Rules:
   • Change text only between the quotes "like this".
   • Each item in a list sits between { } and ends with a comma.
   • To HIDE something without deleting it, set  show: false
   • To ADD an item, copy an existing { ... }, block, paste it below,
     and change the text.
   • To REMOVE an item, delete its whole { ... }, block.
   • A section with nothing in it disappears automatically, along with
     its menu link. Section numbers (01, 02 ...) renumber themselves.
   • Lines starting with // are notes and are ignored.
   Save, then refresh the page to see the change.
   ===================================================================== */

window.SITE = {

  name: "Sayan Samanta",

  // Order of the sections on the page, top to bottom. Reorder these words
  // to move a section. Hidden or empty sections are skipped automatically.
  sectionOrder: ["work", "projects", "toolkit", "about", "videos", "contact"],
  tabTitle: "Sayan Samanta: Quant and Model Risk",

  // ------------------------------------------------------------ HERO
  hero: {
    eyebrow: "",
    headline: "I stress-test the models banks rely on when the economy breaks.",
    subline: "Quantitative analyst in Model Risk at Morgan Stanley, working on macroeconomic stress scenarios, model testing, and review and challenge for CCAR and PPNR.",
    portrait: "portrait-cutout.webp",          // set to "" to remove the photo
    primaryButton: "View my work",
    secondaryButton: "Get in touch",
    secondaryLink: "#contact",       // where the second button goes
  },

  // ------------------------------------------------- CREDENTIAL TILES
  credentials: [
    { show: false, label: "QUANT · MODEL RISK", text: "Morgan Stanley, since 2025" },
    { show: false, label: "REGULATORY",         text: "CCAR, CECL & OCC exam work" },
    { show: false, label: "CREDIT RISK",        text: "PD, LGD & scorecard validation, PwC" },
    { show: false, label: "M.SC.",              text: "Mathematical Statistics & Probability, University of Calcutta" },
  ],

  // ------------------------------------------------------------ WORK
  work: {
    intro: "Scenario design, monitoring and independent review and challenge of the models banks rely on for capital and credit decisions.",

    roles: [
      {
        show: true,
        dates: "MAR 2025 – PRESENT",
        title: "Model Risk & Scenario Analysis",
        org: "Morgan Stanley",          // employer name; leave "" to hide it
        text: "Macroeconomic scenario design, model testing, and review and challenge of the models behind regulatory stress testing, plus OCC exam support. Built integrated platforms that automate model testing and monitoring.",
        stats: [                        // big numbers; use [] for none
          { value: "25+",         label: "model use cases" },
          { value: "2,000 hours", label: "saved a year" },
        ],
      },
      {
        show: true,
        dates: "JUN 2023 – MAR 2025",
        title: "Credit Risk Modelling",
        org: "PwC Acceleration Centers",
        text: "Independent validation of credit risk models: CECL and CCAR probability-of-default (PD) and loss-given-default (LGD) models, and machine-learning acquisition scorecards. Each model was replicated, then tested through backtesting, coefficient-stability checks and sensitivity analysis.",
        stats: [
          { value: "CECL · CCAR", label: "regulatory frameworks" },
          { value: "PD · LGD",    label: "plus ML scorecards" },
        ],
      },
    ],

    // Education: style "card" shows it as a card next to the roles,
    //            style "line" shows it as one line of small text below them,
    //            style "none" hides it from the Work section.
    education: {
      style: "none",
      dates: "",
      title: "Statistics & Probability",
      text: "M.Sc. in Mathematical Statistics and Probability, University of Calcutta. B.Sc. in Mathematics and Statistics, Ramakrishna Mission Residential College.",
      line: "EDUCATION — M.Sc. Mathematical Statistics & Probability, University of Calcutta · B.Sc. Mathematics & Statistics, RKM Residential College",
    },

    timeline: [                         // use [] to hide the timeline
      { label: "Master's in Statistics",    year: "2021" },
      { label: "PwC Acceleration Centers", year: "2023" },
      { label: "Morgan Stanley",           year: "2025" },
    ],
  },

  // --------------------------------------------------------- TOOLKIT
  toolkit: [
    { show: true, group: "Models",  tags: ["CCAR", "CECL", "PD", "LGD", "Acquisition scorecards"] },
    { show: true, group: "Methods", tags: ["Model replication", "Backtesting", "Sensitivity analysis", "Coefficient stability", "Time series", "Scenario design", "Machine learning"] },
    { show: true, group: "Tools",   tags: ["Python", "Pandas", "NumPy", "scikit-learn", "Plotly Dash", "SQL"] },
  ],

  // ---------------------------------------------------------- VIDEOS
  // For any video you only need its ID: the part after "watch?v=" in the
  // YouTube link. The thumbnail and the link are filled in automatically.
  videos: {
    // style "compact": one slim line near the bottom (no thumbnails, not in the menu)
    // style "full":    the big section with video thumbnails
    style: "compact",
    name: "SYNK with Sayan",
    linkLabel: "Watch on YouTube",
    intro: "Short documentary-style explainers on business, technology and AI in India. Researched, written, shot and edited by one person.",
    channelUrl: "https://www.youtube.com/@SYNKwithSayan/videos",

    featured: {
      show: false,
      id: "VveOCkScJwI",
      tag: "FEATURED",
      duration: "9:50",
      title: "The Death of 'Safe': How Volvo lost its edge",
      text: "In 1959 Volvo gave the world the three-point seatbelt and saved over a million lives. Today the brand that invented car safety no longer owns the word.",
    },

    latestLabel: "",                    // small label above the cards; "" for none
    latest: [                           // all cards are the same size; 4 fit in a row
      { show: true, id: "8CypEwEuvrI", duration: "3:11", title: "Why ₹1 Lakh Feels Broke in India Today" },
      { show: true, id: "mB3pnjk4v5s", duration: "7:47", title: "The Dark Reality Behind Jio's 'Free' Gemini" },
      { show: true, id: "VveOCkScJwI", duration: "9:50", title: "The Death of 'Safe': How Volvo Lost Its Edge" },
      { show: true, id: "j5qPGjKgrJg", duration: "4:29", title: "The Fall of BluSmart" },
    ],

    process: ["RESEARCH", "SCRIPT", "SHOOT", "EDIT & ANIMATE"],   // use [] to hide
  },

  // -------------------------------------------------------- RESEARCH
  research: [
    {
      show: false,
      status: "IN PROGRESS · DATA COLLECTION",
      title: "Do oil price headlines move stock returns? Revisiting Narayan & Narayan (2016)",
      text: "Building a fresh daily dataset of oil-related news headlines and market closes to test whether the original findings still hold.",
      tags: "Econometrics · Time series · Python",
      link: "",                         // e.g. a PDF or SSRN link; "" for none
    },
  ],

  // -------------------------------------------------------- PROJECTS
  projects: [
    {
      show: true,
      badge: "Latest project",          // small label above the title; "" for none
      title: "Scenario Review Platform",
      text: "One platform for reviewing a large macroeconomic stress-scenario model, one variable at a time: exact replication, a diagnostic battery, adjustment review, conceptual-soundness review, and like-for-like challenger models.",
      tags: "Python · Time-series econometrics · Model Risk",
      status: "",
      link: "suite.html",               // the case-study page in this folder
      linkLabel: "Read the case study", // text on the link
    },
    {
      show: true,
      title: "Daily Banking Brief",
      text: "A personal AI news pipeline that reads Economic Times premium and Financial Times coverage every day and writes a short brief on global banking: regulation, macro, geopolitics, and what moves trading, wealth and asset-management businesses. Includes a charts view and saves a daily dataset for research.",
      tags: "Python · LLM API · Automation",
      status: "STATUS: RUNNING DAILY",  // "" for none
      link: "",                         // e.g. GitHub link; "" for none
      // linkLabel: "View",             // optional: text on the link
    },
    {
      show: true,
      title: "Spend Analyzer",
      text: "Turns PDF statements from several Indian banks into categorised spending, charts and an Excel export, using AI to read the statements directly.",
      tags: "Python · PDF parsing · Claude API",
      status: "",
      link: "",
    },
  ],

  // ----------------------------------------------------------- ABOUT
  about: "Statistician by training, model risk analyst by profession. My job is asking whether a model deserves the trust placed in it. On the side, my YouTube channel applies the same habit to the news: what does the data actually say?",

  // --------------------------------------------------------- CONTACT
  contact: {
    headline: "Let's talk.",
    text: "For research conversations and collaborations.",
    email: "sayansamanta065@gmail.com",
    linkedin: "https://www.linkedin.com/in/sayan-samanta-6aa272218",
    youtube: "https://www.youtube.com/@SYNKwithSayan",
    cv: "",                             // link to a CV page; "" hides the CV links
  },

  // ---------------------------------------------------------- FOOTER
  footer: {
    left: "Sayan Samanta · 2026",
    disclaimer: "Views are my own and do not represent my employer. Nothing on this site is investment advice.",
  },
};

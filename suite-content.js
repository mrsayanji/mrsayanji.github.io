/* =====================================================================
   CASE-STUDY CONTENT — the text of suite.html.
   Same rules as content.js: change text only between the quotes,
   copy a { ... }, block to add an item, delete one to remove it,
   set show: false to hide something. Save, then refresh the page.
   Public version only: no outcomes, model-specific details or
   internal workflow terms.
   ===================================================================== */

window.SUITE = {

  tabTitle: "Scenario Review Platform — Sayan Samanta",

  // ------------------------------------------------------------ HERO
  hero: {
    eyebrow: "Case study",
    title: "Scenario Review Platform",
    tagline: "One platform, one variable at a time.",
    summary: "A platform I designed and built for the independent review of a large macroeconomic stress-scenario model. It brings replication, diagnostics, adjustment review, conceptual-soundness review and challenger modelling into one place, so every variable can be reviewed end to end on a single screen.",
    facts: [
      { value: "4", label: "inputs" },
      { value: "5", label: "review stages" },
      { value: "1", label: "platform" },
    ],
  },

  // --------------------------------------------------------- PROBLEM
  problem: {
    title: "The problem",
    text: "Reviewing a stress-scenario model means answering five questions for every variable: is it implemented correctly, do its statistics hold up, what was adjusted, does the path make economic sense, and would a different method do better. The evidence for each answer usually sits in different files, notebooks and slides. A reviewer spends more time assembling evidence than judging it, and nothing ties a finding back to the data that produced it.",
  },

  // ---------------------------------------------------------- INPUTS
  inputsTitle: "Pulled from internal platforms",
  inputs: [
    { name: "Historical paths",    text: "Observed history for every variable" },
    { name: "Core projections",    text: "Approved projections of the core scenario variables" },
    { name: "Model specification", text: "How each variable is estimated or derived" },
    { name: "Adjustment file",     text: "Which variables were adjusted, and their adjusted paths" },
  ],

  // ---------------------------------------------------------- STAGES
  // In review order. "fallback" adds a side box next to that stage.
  flowTitle: "The review flow",
  flowIntro: "Every variable passes through the same five stages on one platform. Only paths that don't hold up reach the challenge stage.",
  challengeGate: "Only paths that don't hold up",
  replicationLink: "Exact replication makes challengers comparable",
  stages: [
    {
      id: "replication",
      name: "Replication",
      short: "Prove the implementation is exact",
      question: "Is the model implemented exactly as specified?",
      does: [
        "Rebuilds every projection from the inputs, using the model specification.",
        "Compares replicated and published paths, variable by variable.",
        "Sends any mismatch back to the developers before the review continues.",
      ],
      why: "Every later stage depends on an exact baseline, the challenge stage most of all.",
      fallback: { name: "Back to developers", text: "If it doesn't match" },
    },
    {
      id: "diagnostics",
      name: "Diagnostics",
      short: "Every method's tests, one view",
      question: "Do the fitted models hold up statistically?",
      does: [
        "Runs a diagnostic battery for each estimation method in the framework, including regression and error-correction models.",
        "Covers Durbin-Watson, Breusch-Godfrey, Ljung-Box, Breusch-Pagan, ARCH, Jarque-Bera, ADF, CUSUM, VIF and condition number.",
        "Shows every test for a variable next to its history, in one view.",
      ],
      why: "Weaknesses are visible at a glance instead of buried across separate reports.",
    },
    {
      id: "adjustments",
      name: "Adjustment review",
      short: "What changed, and why",
      question: "What did the developers change, and why?",
      does: [
        "Reads the adjustment file and overlays adjusted and unadjusted paths.",
        "Separates variables adjusted directly from those that moved only because their drivers changed.",
        "Puts each adjustment next to its stated rationale.",
      ],
      why: "The deep review starts from a clear picture of where judgement was applied.",
    },
    {
      id: "soundness",
      name: "Conceptual soundness",
      short: "Does each path make economic sense?",
      question: "Does each path make economic sense for this scenario?",
      does: [
        "Path review in the auto-built path viewer: every projection against its history.",
        "Tests paths against the scenario narrative and its key risk factors.",
        "Checks that common drivers behave consistently across variables.",
        "Considers the impact on downstream users of these variables in capital planning.",
      ],
      why: "This is where statistics become an economic verdict.",
    },
    {
      id: "challenge",
      name: "Challenge",
      short: "Alternative methods, per variable",
      question: "Would a different method produce a more defensible path?",
      does: [
        "For paths that don't hold up, fits alternative methods from the same framework, for example volatility scaling instead of regression.",
        "Builds challengers that reflect current market dynamics and regional and geopolitical conditions.",
        "Compares each challenger like-for-like with production, on the replicated baseline.",
      ],
      why: "Review moves from critique to evidence-backed alternatives.",
    },
  ],

  // ------------------------------------------- WHY REPLICATION FIRST
  replication: {
    title: "Why replication comes first",
    text: "The developers already have their model, so why rebuild it? Because the challenge stage swaps methods variable by variable: volatility scaling where the model uses regression, for example. That comparison is only fair if everything else is identical. An exact replication gives the platform the developers' own baseline, so any difference in a challenger path comes from the method, not from the code.",
  },

  // -------------------------------------------------------- MOCK-UP
  mockup: {
    title: "One variable, one view",
    text: "Every stage of the review for a single variable sits on one screen.",
    label: "Illustrative: synthetic data, not real model output.",
    variable: "Illustrative variable",
  },

  // ------------------------------------------- WHAT THIS DEMONSTRATES
  demonstrates: {
    title: "What this demonstrates",
    columns: [
      {
        heading: "For banks",
        points: [
          "Independent challenge, not just commentary on the developer's model.",
          "Reproducible review cycles with a clear evidence trail.",
          "Statistical diagnostics and conceptual soundness reviewed together.",
          "Attention to downstream impact in capital planning.",
        ],
      },
      {
        heading: "For hedge funds",
        points: [
          "Exact replication before any comparison: the same discipline as backtest hygiene.",
          "Method comparisons that isolate the effect of the method itself.",
          "Statistics first, then economic judgement on top.",
          "Building research tooling, not just using it.",
        ],
      },
    ],
  },

  builtWith: "Python · Time-series econometrics · Interactive HTML",

  // ---------------------------------------------------------- FOOTER
  footer: {
    left: "Sayan Samanta · 2026",
    disclaimer: "Views are my own and do not represent my employer. Nothing on this site is investment advice.",
  },
};

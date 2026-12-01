export const profile = {
  name: "António Mendes",
  title: "Senior Data Scientist",
  location: "Lisbon, Portugal",
  email: "soeiromendes.antonio@gmail.com",
  // Used for the page description and link previews.
  tagline: "Data scientist working on crypto products.",
  intro: [
    "Hi, I'm António. I'm a data scientist working on crypto products.",
    "Now at Phantom. Before that, Dune and Adjust.",
  ],
  // Shown after the email link under the intro.
  links: [
    { label: "GitHub", href: "https://github.com/antonio-mendes" },
    { label: "X", href: "https://x.com/antonio_smendes" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/antoniosmendes/" },
    { label: "ORCID", href: "https://orcid.org/0009-0003-7301-2555" },
  ],
  experience: [
    {
      company: "Phantom",
      url: "https://phantom.com",
      role: "Senior Data Scientist",
      period: "Apr 2024 – now",
      summary:
        "Product analytics for onboarding, multichain expansion, Social and stablecoins, and the dbt models behind company-wide dashboards.",
    },
    {
      company: "Dune",
      url: "https://dune.com",
      role: "Software Engineer & Data Scientist",
      period: "Sep 2021 – Apr 2024",
      summary:
        "Joined as a data scientist and moved into software engineering. Shipped DuneAI Text-to-SQL and maintained Spellbook, Dune's open-source dbt project, through the DuneSQL migration.",
    },
    {
      company: "Adjust",
      url: "https://www.adjust.com",
      role: "Fraud Data Science Team Lead",
      period: "Jul 2017 – Jul 2021",
      summary:
        "Joined as a junior data scientist, moved into fraud data science and went on to lead the fraud data science team. Our models prevented hundreds of millions in fraudulent spend.",
    },
    {
      company: "BNP Paribas Personal Finance",
      role: "Junior Data Scientist",
      period: "Jan 2016 – Jun 2017",
      summary: "Pricing analysis, dashboards and A/B tests for consumer credit.",
    },
  ],
  // Side projects, newest first. `summary`, `period` and `logo` are optional.
  projects: [
    {
      name: "onion-themes",
      url: "https://github.com/antonio-mendes/onion-themes",
      period: "2026",
      summary:
        "Four generative terrain themes for Onion OS on the Miyoo Mini: Landform, in ordered dither, and Keep, in isometric blocks. One Python script generates each theme's icons, screens, sounds and charging animation.",
      logo: "onionThemes",
    },
    {
      name: "olhamisto.pt",
      url: "https://olhamisto.pt",
      period: "2026",
      summary:
        "A phone app for reporting a street problem to the right parish council or city hall, anywhere in Portugal. Take a photo, drop a pin, and it finds who to email and writes the message. No account.",
      // Key into the logo components in src/components/sections/projects.tsx.
      logo: "olhamisto",
    },
    {
      name: "Men10",
      url: "https://open.spotify.com/artist/2GcDe4oqeMII9AUAxSSswZ",
      period: "2012 – unfinished",
      summary: "Beatmaking.",
      logo: "men10",
    },
  ],
  education: [
    {
      school: "Universidade Nova de Lisboa",
      detail: "Bachelor's Degree, Information Management",
      period: "2010 – 2015",
      location: "Lisbon, Portugal",
    },
    {
      school: "University of Ljubljana",
      detail: "Economics · Erasmus exchange",
      period: "2015",
      location: "Ljubljana, Slovenia",
    },
    {
      school: "Instituto Superior Técnico",
      detail: "Master's coursework, Applied Mathematics",
      period: "2015",
      location: "Lisbon, Portugal",
    },
  ],
  skills: [
    "SQL",
    "Python",
    "dbt",
    "onchain data",
    "statistical modeling",
    "machine learning",
    "data visualization",
  ],
  certifications: ["Participant, Lisbon Machine Learning School (LxMLS)"],
  // Papers, newest first. `context` is the venue or series; `logo` is optional.
  publications: [
    {
      title: "Do Holders React to Cyberattack News? Short-run Evidence on Cryptoasset Custody",
      url: "https://doi.org/10.2139/ssrn.7732759",
      context: "SSRN preprint",
      when: "2026",
      // Key into the logo components in src/components/sections/publications.tsx.
      logo: "leakingVault",
    },
  ],
  // Talks and events, newest first. `role` is shown for events; `place` is optional.
  talks: [
    { title: "Solana x402 Hackathon", role: "Judge", when: "2025" },
    { title: "DuneCon", role: "Host", context: "Dune", when: "2023" },
    {
      title: "Decoding of EVM Smart Contracts 101",
      place: "Kyiv",
      when: "Dec 2022",
      context: "Ethereum Ukraine",
    },
    {
      title: "Smart contract decoding",
      place: "Lisbon",
      when: "Nov 2022",
      context: "Dune meetup",
    },
    {
      title: "Data & Analytics — Uma carreira e um caminho",
      place: "Webinar",
      when: "Jan 2021",
      context: "Conta Connosco",
    },
    {
      title: "Mobile attribution fraud education",
      place: "Tokyo and São Paulo",
      when: "2020–2021",
      context: "Adjust",
    },
  ],
} as const;

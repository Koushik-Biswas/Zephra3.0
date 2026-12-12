/**
 * TEMPORARY rebuild shim: the previous (v9 Aurora) copy model, kept only so the old
 * sections keep compiling while the new page is built. The new copy lives in lib/content.ts.
 * Delete this file once nothing imports it.
 */

/**
 * Every word on the page. Source: the approved v9 homepage only.
 * House style applied: em/en dashes replaced with commas or "to".
 * Sample numbers stay labelled illustrative.
 */

const Z = "https://zephraai.com";

export const site = {
  name: "Zephra",
  url: Z,
  email: "hello@zephraai.com",
  title: "Zephra | AI marketing platform that drives better marketing ROI",
  description:
    "Zephra AI creates, runs and optimises campaigns across Google, Meta and LinkedIn, connecting marketing with lead quality and sales outcomes. Explore the product or book a demo.",
  legal: "© 2026 Zephra · A Growthsynth product",
  legalNote: "Homepage design prototype · Product preview uses illustrative data.",
};

export const links = {
  demo: `${Z}/demo`,
  signup: `${Z}/?signup=1`,
  login: `${Z}/?signup=1&tab=signin`,
  howItWorks: `${Z}/how-it-works`,
  industries: `${Z}/industries`,
  pricing: `${Z}/pricing`,
  product: `${Z}/product`,
  security: `${Z}/security`,
  about: `${Z}/about`,
};

export const nav = {
  links: [
    { label: "Platform", href: "#platform" },
    { label: "How it works", href: links.howItWorks },
    { label: "Who it's for", href: links.industries },
    { label: "Pricing", href: links.pricing },
  ],
  login: { label: "Log in", href: links.login },
  cta: { label: "Book a demo", href: links.demo },
};

export const hero = {
  prefix: "Zephra, the AI marketing platform that",
  phrases: [
    "drives better marketing ROI.",
    "runs your campaigns end to end.",
    "optimises for leads that convert.",
    "reduces wasted ad spend.",
    "understands your business.",
    "optimises your campaigns 24/7.",
  ],
  intro:
    "Zephra connects lead quality and sales outcomes to your campaigns and orchestrates what changes next, so your marketing works better attracting more customers, not just more leads.",
  primary: { label: "Book a demo", href: links.demo },
  secondary: { label: "See Zephra in action", href: "#product-demo" },
  trustline: "Working for your business 24/7. You stay in control.",
  platformsLabel: "Works across",
  platforms: ["Google Ads", "Meta Ads", "LinkedIn Ads"],
};

export const results = {
  eyebrow: "Real marketing results",
  title: "Better marketing. Measurable impact.",
  items: [
    { value: 60, prefix: "+", suffix: "%", label: "Qualified high-value leads" },
    { value: 30, lead: "Up to", suffix: "%", label: "Lower cost per opportunity" },
    { value: 70, suffix: "%", label: "Relevant leads generated" },
  ],
  note: "Selected reported campaign results. +60% measured over 30 days; 70% relevance among the first 100 leads within 25 days. Individual outcomes vary.",
  clientsLabel: "Our clients",
  clients: ["Klüber Lubrication", "OKS"],
};

export const platform = {
  eyebrow: "Connected by intelligence",
  title: "Make every part of your marketing work better together.",
  body: "Zephra brings your entire campaign together, powered by your business knowledge, marketing expertise and sales insights.",
  benefits: ["Intelligently orchestrated", "Continuously optimised", "Focused on business outcomes"],
  explore: { label: "Explore the platform ↓", href: "#product-demo" },
  nodesTop: [
    { n: "01", title: "Strategy & audiences", text: "Know who to reach" },
    { n: "02", title: "Messaging & creative", text: "Make every ad relevant" },
    { n: "03", title: "Campaigns & budgets", text: "Make investment count" },
  ],
  nodesBottom: [
    { n: "04", title: "Landing pages", text: "Turn interest into action" },
    { n: "05", title: "Tracking & analytics", text: "Measure what matters" },
    { n: "06", title: "Optimisation", text: "Improve what works" },
  ],
  core: { title: "Zephra AI", loop: "Understand · Decide · Act · Learn", base: "Business context + Marketing expertise" },
  feedback: "Lead quality · CRM signals · Sales outcomes",
  diagramLabel:
    "Zephra AI coordinates six campaign capabilities, informed by lead quality, CRM signals and sales feedback.",
  links: [
    { label: "Explore product capabilities →", href: links.product },
    { label: "How Zephra works →", href: links.howItWorks },
  ],
};

export type Stage = {
  label: string;
  title: string;
  desc: string;
  status: string;
  metrics: [string, string, string][];
  viztitle: string;
  viztag: string;
  bars: [string, number][];
  decision: string;
  detail: string;
  rule: string;
  next: string;
};

export const demo = {
  workspace: "zephra / Growth workspace",
  tag: "Interactive concept · sample data",
  sidebar: "Campaign workflow",
  campaign: "Illustrative campaign · Industrial services",
  nextMove: "Zephra's next move",
  footLeft: "Example workflow · no live accounts connected",
  footRight: "Strategy → execution → learning",
  stages: [
    {
      label: "Strategy",
      title: "Start with the business goal.",
      desc: "Generate relevant enquiries from operations and procurement teams.",
      status: "Planning",
      metrics: [
        ["Monthly budget", "₹60k", "Defined limit"],
        ["Primary outcome", "RFQs", "Qualified enquiries"],
        ["Channels", "3", "Evaluate fit"],
      ],
      viztitle: "Campaign plan",
      viztag: "Proposed",
      bars: [
        ["Google Search", 72],
        ["LinkedIn", 46],
        ["Meta", 30],
      ],
      decision: "Align the campaign to qualified demand.",
      detail: "Use the business context to choose audiences, channel mix and messaging before creating assets.",
      rule: "Budget limit stays unchanged.",
      next: "Review the plan before launch.",
    },
    {
      label: "Creative",
      title: "Create for the right audience.",
      desc: "Messaging and creative built around the customer need.",
      status: "Drafts",
      metrics: [
        ["Concepts", "3", "For review"],
        ["Audience", "Ops", "Decision makers"],
        ["Offer", "RFQ", "Consistent CTA"],
      ],
      viztitle: "Creative concepts",
      viztag: "Draft",
      bars: [
        ["Reduce downtime", 85],
        ["Improve reliability", 62],
        ["Request a quote", 48],
      ],
      decision: "Keep the message aligned.",
      detail: "Generate concepts tied to buying requirements, not generic awareness claims.",
      rule: "Brand and offer stay consistent.",
      next: "Review assets before publishing.",
    },
    {
      label: "Landing page",
      title: "Connect the ad to the page.",
      desc: "Create a relevant landing experience for the same offer.",
      status: "Review",
      metrics: [
        ["Page variant", "B", "Draft"],
        ["Form fields", "4", "Proposed"],
        ["CTA", "RFQ", "Matches ad"],
      ],
      viztitle: "Landing-page structure",
      viztag: "Draft",
      bars: [
        ["Offer & proof", 85],
        ["Product fit", 65],
        ["Enquiry form", 48],
      ],
      decision: "Remove unnecessary friction.",
      detail: "Match the campaign promise and ask for information useful to qualification.",
      rule: "Publishing needs approval in this example.",
      next: "Track qualified enquiries after launch.",
    },
    {
      label: "Launch",
      title: "Launch with a defined objective.",
      desc: "Campaigns, assets and measurement aligned before launch.",
      status: "Review",
      metrics: [
        ["Spend limit", "₹60k", "No increase"],
        ["Campaigns", "3", "Proposed"],
        ["Tracking", "Ready", "Verify setup"],
      ],
      viztitle: "Proposed channel allocation",
      viztag: "Review",
      bars: [
        ["Google Ads", 60],
        ["LinkedIn Ads", 27],
        ["Meta Ads", 13],
      ],
      decision: "Check readiness before launch.",
      detail: "Review settings, assets, landing pages and measurement. Launch only under configured permissions.",
      rule: "Total spend stays within the cap.",
      next: "Confirm launch and monitor delivery.",
    },
    {
      label: "Tracking",
      title: "Measure what matters.",
      desc: "Connect campaign events with available qualification feedback.",
      status: "Monitoring",
      metrics: [
        ["Enquiries", "80", "Sample"],
        ["Qualified", "22", "Sample"],
        ["Opportunities", "8", "Sample"],
      ],
      viztitle: "Example acquisition funnel",
      viztag: "Sample counts",
      bars: [
        ["Enquiries", 100],
        ["Qualified", 27.5],
        ["Opportunities", 10],
      ],
      decision: "Look beyond the form fill.",
      detail: "Use customer fit and sales feedback to understand which acquisition signals are meaningful.",
      rule: "Check event delivery and data quality.",
      next: "Gather more feedback before drawing conclusions.",
    },
    {
      label: "Optimise",
      title: "Improve the next decision.",
      desc: "Identify a potential shift based on cost and lead quality.",
      status: "Needs review",
      metrics: [
        ["Spend cap", "₹60k", "Unchanged"],
        ["Test shift", "₹6k", "Proposed"],
        ["Review", "30d", "Example window"],
      ],
      viztitle: "Sample qualified leads by channel",
      viztag: "Illustrative",
      bars: [
        ["Google Ads", 80],
        ["LinkedIn Ads", 65],
        ["Meta Ads", 25],
      ],
      decision: "Test a change, not an assumption.",
      detail: "Propose a limited budget adjustment where the evidence supports testing. Keep monitoring results.",
      rule: "Approval needed for this example.",
      next: "Review qualification and cost per opportunity.",
    },
  ] satisfies Stage[],
};

export const beyond = {
  eyebrow: "Beyond the click",
  title: "More leads mean little if they don’t become business.",
  body: "Zephra connects campaign performance with lead quality and sales outcomes to decide what to improve next, even before a sale closes.",
  tabsLabel: "Illustrative optimisation examples",
  scenarios: [
    {
      tab: "Lead quality",
      tag: "Real estate · sample scenario",
      title: "Cheap enquiries aren't always valuable.",
      desc: "One audience produces more enquiries, but another generates more attended viewings. Zephra checks lead quality before recommending a change.",
      action: "Next move: propose a capped budget shift and monitor attended viewings.",
      cols: ["Sample metric", "Audience A", "Audience B"],
      rows: [
        ["Spend", "₹30,000", "₹30,000"],
        ["Enquiries", "120", "60"],
        ["Attended viewings", "6", "24"],
        ["Cost / viewing", "₹5,000", "₹1,250"],
      ],
    },
    {
      tab: "Channel budget",
      tag: "B2B services · sample scenario",
      title: "The cheapest lead is not the best channel.",
      desc: "Google generates more enquiries, but LinkedIn has more qualified opportunities. A small sample calls for a controlled test, not a sweeping change.",
      action: "Next move: propose a limited reallocation, subject to approval and learning limits.",
      cols: ["Sample metric", "Google", "LinkedIn"],
      rows: [
        ["Spend", "₹40,000", "₹40,000"],
        ["Enquiries", "80", "40"],
        ["Opportunities", "4", "8"],
        ["Cost / opportunity", "₹10,000", "₹5,000"],
      ],
    },
    {
      tab: "Landing pages",
      tag: "Professional services · sample scenario",
      title: "The landing page should keep the promise.",
      desc: "A specific consultation offer leads visitors to a generic page. Zephra can prepare a more relevant variant and track qualification after it is published.",
      action: "Next move: test an aligned page, with approval before publishing.",
      cols: ["Element", "Current", "Proposed"],
      rows: [
        ["Offer", "Our services", "Consultation"],
        ["Form", "9 fields", "4 fields"],
        ["CTA", "Learn more", "Book a call"],
        ["Evaluation", "Form fills", "Qualified leads"],
      ],
    },
  ],
  foot: "Illustrative data, not a customer case study or a performance guarantee.",
  feedback: "Start with team feedback or connect CRM signals where available.",
  feedbackLink: { label: "See how sales feedback guides decisions →", href: links.howItWorks },
};

export const challenges = {
  eyebrow: "Choose your next step",
  title: "Where can Zephra help you?",
  items: [
    {
      title: "Already running ads but not seeing results?",
      text: "Find wasted spend and what could improve before committing more budget.",
      link: { label: "Get a free ad account assessment →", href: links.signup },
      note: "10 to 15 min · Account connection required · No campaign changes",
    },
    {
      title: "No team or marketing expertise?",
      text: "Share your goals. Let AI help create, launch and manage your campaigns.",
      link: { label: "See how Zephra could work for you →", href: links.demo },
    },
    {
      title: "Too many tools and people to manage?",
      text: "Coordinate creative, targeting, landing pages and campaign decisions in one place.",
      link: { label: "Explore the platform →", href: "#platform" },
    },
    {
      title: "Getting leads, but not enough customers?",
      text: "Use sales feedback to focus acquisition on enquiries worth pursuing.",
      link: { label: "See sales-informed optimisation →", href: "#intelligence" },
    },
  ],
};

export const control = {
  eyebrow: "Autonomy with accountability",
  title: ["Let AI do the work.", "Keep the decisions that matter."],
  body: "Zephra monitors performance, weighs the evidence and decides when to act, within the boundaries you set.",
  decisionsLabel: "How Zephra makes decisions",
  decisions: [
    { tag: "01 / Authorised", title: "Act.", text: "Make supported changes when evidence and permissions allow." },
    { tag: "02 / Approval", title: "Ask.", text: "Request approval for significant or sensitive changes." },
    { tag: "03 / Diagnosis", title: "Investigate.", text: "Check campaign, tracking and sales signals when the cause is unclear." },
    { tag: "04 / Monitor", title: "Wait.", text: "Keep monitoring when there isn't enough evidence to act." },
  ],
  boundariesTitle: "Your marketing. Your rules. Your accounts.",
  boundariesText: "Review decisions and revoke account access anytime.",
  boundaries: ["Spending limits", "Approval rules", "Account permissions", "Change boundaries"],
  link: { label: "Explore trust and security →", href: links.security },
};

export const faq = {
  eyebrow: "Before you get started",
  title: "Is Zephra right for you?",
  body: "Built for businesses where customer acquisition goes beyond the first visit: enquiries, quotes, consultations, appointments and longer sales journeys.",
  industries: { label: "Explore industry use cases →", href: links.industries },
  pricingTitle: "Fixed monthly subscription.",
  pricingText: "Ad spend is separate.",
  pricing: { label: "View pricing →", href: links.pricing },
  items: [
    {
      q: "Can I start without existing campaigns or marketing expertise?",
      a: "Yes. Start with your goals, customer context and budget. Zephra helps plan and build campaigns. You review and authorise supported actions.",
    },
    {
      q: "Can I keep my existing agency or team?",
      a: "Yes. Zephra can work alongside your team or agency with permissions and approvals configured to suit your workflow.",
    },
    {
      q: "Do I need a CRM?",
      a: "No CRM is needed for the assessment. For sales-informed optimisation, connect available CRM signals or share feedback from your team.",
    },
    {
      q: "How is it different from Google or Meta’s AI?",
      a: "Zephra coordinates campaign elements across channels and uses available lead-quality and sales feedback alongside ad-platform signals.",
    },
    {
      q: "Does it guarantee results?",
      a: "No. It optimises based on available evidence. Results depend on the offer, market, budget and sales process.",
    },
    {
      q: "Can I explore it before connecting my accounts?",
      a: "Yes. A demo requires no ad-account access. A free assessment requires an account connection but does not change campaigns.",
    },
  ],
};

export const close = {
  eyebrow: "Make growth work better",
  title: "Give your marketing the attention it deserves.",
  body: "See how Zephra could work for your business.",
  primary: { label: "Book a demo →", href: links.demo },
  secondary: { label: "Run a free assessment", href: links.signup },
  trustline: "30-minute demo · No ad-account access required to book",
};

export const footer = {
  tagline: ["Make growth work better.", "AI marketing for businesses that want better results with less effort."],
  columns: [
    {
      title: "Product",
      links: [
        { label: "Platform", href: "#platform" },
        { label: "How it works", href: links.howItWorks },
        { label: "Trust & control", href: "#control" },
        { label: "Pricing", href: links.pricing },
      ],
    },
    {
      title: "Explore",
      links: [
        { label: "Who it's for", href: links.industries },
        { label: "Product preview", href: "#product-demo" },
        { label: "Free assessment", href: links.signup },
        { label: "Book a demo", href: links.demo },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About Zephra", href: links.about },
        { label: "hello@zephraai.com", href: "mailto:hello@zephraai.com" },
        { label: "Security", href: links.security },
      ],
    },
  ],
};

/** Hero showcase. Every string is composed from v9 copy above; nothing new. */
export const showcase = {
  band: `${results.items
    .map((i) => `${i.lead ? `${i.lead} ` : ""}${i.prefix ?? ""}${i.value}${i.suffix} ${i.label}`)
    .join(" · ")} · `.toUpperCase(),
  lowerBand: `${hero.platforms.join(" · ")} · `.toUpperCase(),
  card: {
    kicker: platform.eyebrow,
    title: platform.core.title,
    lines: [platform.core.loop, platform.core.base],
    rowLabel: hero.platformsLabel,
    row: hero.platforms.join(" · "),
    signal: `${results.items[0].prefix}${results.items[0].value}${results.items[0].suffix} ${results.items[0].label}`,
  },
};

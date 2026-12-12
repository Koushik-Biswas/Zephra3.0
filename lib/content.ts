/**
 * Every word on the page lives here. Nothing in a component should be hard-coded copy.
 *
 * Sources:
 *   LOCKED = Zephra Brand Guidelines v3.1 locked website language (section noted).
 *   v9     = the approved v9 homepage copy.
 *   NEW    = written for this build (agency segment etc.). Needs owner approval before launch.
 * House style: no em dashes or en dashes. Sample numbers stay labelled illustrative.
 */

const Z = "https://zephraai.com";

export const site = {
  name: "Zephra",
  url: Z,
  title: "Zephra | AI-Powered Performance Marketing Platform",
  // LOCKED §17 short company description
  description:
    "Zephra brings paid-acquisition performance together with available lead-quality and business context, helping teams make better decisions, improve execution and get more from their marketing spend.",
  legal: "© 2026 Zephra · A Growthsynth product",
  legalNote: "Product previews use illustrative sample data.",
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

/** Primary CTA, LOCKED §13. Keep the arrow; never rename casually. */
export const primaryCta = { label: "Run Free Ad Account Assessment →", short: "Free assessment", href: links.signup };
export const demoCta = { label: "Book a demo", href: links.demo };

export const nav = {
  links: [
    { label: "How it works", href: "#system" },
    { label: "Product", href: "#product" },
    { label: "Capabilities", href: "#capabilities" },
    { label: "Who it's for", href: "#audience" },
    { label: "Proof", href: "#proof" },
    { label: "FAQ", href: "#faq" },
  ],
  login: { label: "Log in", href: links.login },
  menuLabel: "Menu",
  closeLabel: "Close",
};

/** HUD and preloader micro-copy. Decorative system labels only, never metrics. */
export const hud = {
  boot: "Initialising signal core",
  ready: "Signal core online",
  scroll: "Scroll to explore",
  sound: { on: "Sound on", off: "Sound off" },
  theme: { dark: "Dark", light: "Light" },
  sources: ["Google Ads", "Meta Ads", "LinkedIn Ads", "CRM · Sales feedback"],
  qualified: "Qualified high-value",
  core: "Zephra signal core",
};

export const hero = {
  eyebrow: "AI-Powered Performance Marketing Platform", // LOCKED §02
  title: ["Don't just generate leads.", "Generate the ones that drive your business."], // LOCKED §02 Hero
  // LOCKED §13 hero support (em dash replaced per house style)
  support:
    "Build campaigns, creative and landing experiences. Learn what creates value after the lead, and improve what you run next.",
  primary: primaryCta,
  secondary: demoCta,
  platformsLabel: "Works across", // v9
  platforms: ["Google Ads", "Meta Ads", "LinkedIn Ads"], // v9
  // LOCKED §13 ICP qualifier
  qualifier: "Built for sales-assisted and high-consideration businesses where what happens after the lead matters.",
};

export const problem = {
  index: "02",
  label: "The problem",
  statement: "More leads and more activity aren't necessarily more growth.", // LOCKED §02 Problem
  // LOCKED §13 problem bridge
  bridge:
    "Volume ≠ value. Marketing ≠ sales truth. Fragmented optimisation and operational work make it harder to see what is actually driving growth.",
  // §03 core customer frustrations
  items: [
    {
      k: "Volume ≠ value",
      t: "Platforms make form fills, clicks and cheap conversions easy to count. The business cares about which enquiries become qualified opportunities and customers.",
    },
    {
      k: "Marketing ≠ sales truth",
      t: "Marketing sees acquisition metrics. Sales often knows which leads were actually worth pursuing. That judgement must become usable signal.",
    },
    {
      k: "Fragmented optimisation",
      t: "Google, Meta and LinkedIn optimise their own environments. Campaigns can also compete or behave differently. The operator needs a system-level view.",
    },
    {
      k: "Too much operational work",
      t: "Finding the insight, deciding what to change, making the change and checking the result consumes time that should go into strategy.",
    },
  ],
};

export const system = {
  index: "03",
  label: "How it works",
  // LOCKED §13 product/category support
  title: "One coordinated acquisition system to create, manage and improve paid acquisition.",
  // LOCKED §02 explanation
  body: "Built for sales-assisted and high-consideration businesses, Zephra creates, manages and improves paid acquisition across Google, Meta and LinkedIn. It brings campaign performance together with available lead-quality and business context where configured, helping teams understand what deserves attention and improve what they run next.",
  // LOCKED §04 operating model. The only process sequence allowed on the page.
  steps: [
    {
      key: "see",
      n: "01",
      label: "See",
      question: "What changed?",
      title: "Bring acquisition performance and the relevant evidence into view.",
      tags: ["Performance", "Signals", "Context"],
    },
    {
      key: "understand",
      n: "02",
      label: "Understand",
      question: "Why does it matter?",
      title: "Interpret why it matters and whether the available evidence is useful enough.",
      tags: ["Evidence", "Signal quality", "Meaning"],
    },
    {
      key: "decide",
      n: "03",
      label: "Decide",
      question: "What next?",
      title: "Choose whether to act, review, investigate or wait.",
      tags: ["Act", "Review", "Investigate / Wait"],
    },
    {
      key: "act",
      n: "04",
      label: "Act",
      question: "Do it within controls.",
      title: "Execute supported actions within approvals, permissions, spend controls and guardrails.",
      tags: ["Execution", "Controls", "Governance"],
    },
    {
      key: "learn",
      n: "05",
      label: "Learn",
      question: "What happened?",
      title: "Use the result and outcome evidence to improve the next decision.",
      tags: ["Outcomes", "Feedback", "Learning"],
    },
  ],
  loopNote: "Governance stays around Decide and Act: approvals, permissions, spend controls and action guardrails.",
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

export const product = {
  index: "04",
  label: "Inside Zephra",
  title: "Know what's working. Know what isn't. Know what to change next.", // LOCKED §17 approved hook
  // §17 approved LinkedIn About line
  body: "Not a dashboard. Not a reporting tool. A system that creates campaigns, finds wasted spend, shows you the evidence, and executes the changes you've approved.",
  tag: "Illustrative product preview · sample data",
  // §14 on-brand agent output and §09 worked example
  decision: {
    kicker: "Decision · Campaign B",
    metric: "L3 Qualified · CPQL ₹4,820",
    insight: "Qualified opportunities are improving in Campaign B despite lower raw lead volume.",
    recommendation: "Increase allocation gradually and review after the next learning window.",
    confidence: "Confidence: moderate",
    options: ["Apply", "Review", "Investigate", "Wait"],
    elapsed: "Outcome check after the next learning window",
  },
  // v9 interactive workflow (sample data)
  workspace: "zephra / Growth workspace",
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

export type ModuleStatus = "available" | "build" | "planned";

export const capabilities = {
  index: "05",
  label: "Capabilities",
  title: "Ten modules. Five available today.", // §04 capability architecture
  // §17 approved LinkedIn About line
  body: "We'll always tell you exactly what's live, what's in build, and what's still ahead.",
  status: { available: "Available", build: "In Build", planned: "Planned" } satisfies Record<ModuleStatus, string>,
  pillars: ["See", "Understand", "Decide", "Act", "Learn"],
  // LOCKED §04. Module names are proper nouns and always carry their job line.
  modules: [
    {
      pillar: "See",
      name: "Signals & Outcome Tracking",
      job: "Capture advertising, lead and downstream outcome signals, server-side, joined to a person, and make them usable for optimisation.",
      status: "available",
    },
    { pillar: "Understand", name: "Audience Intelligence", job: "Which segments actually produce value.", status: "build" },
    { pillar: "Understand", name: "Lead Intelligence", job: "Validate, grade and qualify every enquiry.", status: "build" },
    { pillar: "Understand", name: "Revenue Intelligence", job: "Connect acquisition to pipeline and revenue.", status: "planned" },
    { pillar: "Decide", name: "Decision Centre", job: "Diagnose the problem, rank what changes, show the evidence.", status: "build" },
    { pillar: "Act", name: "Campaign Engine", job: "Plan, build and launch across Google, Meta, LinkedIn.", status: "available" },
    { pillar: "Act", name: "Creative Engine", job: "Generate and test ad variants at volume.", status: "available" },
    { pillar: "Act", name: "Landing Engine", job: "Build and improve conversion pages.", status: "available" },
    { pillar: "Act", name: "Optimisation Engine", job: "Bid, budget and structure changes with safety controls.", status: "available" },
    { pillar: "Learn", name: "Growth Memory", job: "Every outcome improves the next decision.", status: "planned" },
  ] satisfies { pillar: string; name: string; job: string; status: ModuleStatus }[],
};

export const governance = {
  index: "06",
  label: "How Zephra uses AI",
  title: "AI that earns the right to act.", // LOCKED §02 AI philosophy
  lead: "Better decisions before more automation.", // LOCKED §13
  lines: [
    "Zephra can recommend and execute supported actions within your controls.", // LOCKED §13
    "When evidence is weak, review, investigate or wait can be the right decision.", // LOCKED §13
  ],
  // DECIDE options per §04, descriptions from v9
  decisions: [
    { tag: "01", title: "Act", text: "Make supported changes when evidence and permissions allow." },
    { tag: "02", title: "Review", text: "Request approval for significant or sensitive changes." },
    { tag: "03", title: "Investigate", text: "Check campaign, tracking and sales signals when the cause is unclear." },
    { tag: "04", title: "Wait", text: "Keep monitoring when there isn't enough evidence to act." },
  ],
  controlsLabel: "Governance", // LOCKED §13
  controls: ["Approvals", "Permissions", "Spend Controls", "Action Guardrails"],
  boundariesTitle: "Your marketing. Your rules. Your accounts.", // v9
  boundariesText: "Review decisions and revoke account access anytime.", // v9
  link: { label: "Explore trust and security →", href: links.security }, // v9
};

export const audience = {
  index: "07",
  label: "Who it's for",
  title: "Built for teams where what happens after the lead matters.", // NEW, derived from the LOCKED ICP qualifier
  qualifier: hero.qualifier,
  segments: [
    {
      key: "saas",
      tab: "B2B SaaS",
      // NEW: needs owner approval
      title: "Turn pipeline truth into better ad decisions.",
      body: "Optimise toward qualified opportunities, not just form fills. Zephra connects campaign performance with available CRM and sales feedback where configured.",
      points: [
        "Plan, build and launch across Google, Meta and LinkedIn.",
        "Use available sales feedback to improve advertising.", // §02 supporting value
        "Generate leads your sales team wants to work.", // §02 supporting value
      ],
      story: "Illustrative: an operations team reviewing a workflow books a product demonstration.", // §21
      cta: primaryCta,
    },
    {
      key: "agency",
      tab: "Marketing agencies",
      // NEW: needs owner approval. Never "replaces your agency".
      title: "Show clients what happened after the lead.",
      body: "Run Google, Meta and LinkedIn campaigns for high-value B2B clients, and use their sales feedback to improve what you run next.",
      points: [
        "Create campaigns faster.", // §02 supporting value
        "Find wasted spend, with the evidence attached.",
        "Permissions and approvals configured to suit your workflow.", // v9 FAQ
      ],
      story: "Spend less time managing campaigns. Spend more time improving growth.", // §17 approved hook
      cta: demoCta,
    },
  ],
};

export const proof = {
  index: "08",
  label: "Proof",
  title: "Better marketing. Measurable impact.", // v9
  items: [
    { value: 60, prefix: "+", suffix: "%", label: "Qualified high-value leads" },
    { value: 30, lead: "Up to", suffix: "%", label: "Lower cost per opportunity" },
    { value: 70, suffix: "%", label: "Relevant leads generated" },
  ] as { value: number; prefix?: string; lead?: string; suffix: string; label: string }[],
  // v9 evidence note. Claim Standard: add method, account count and baseline before launch.
  note: "Selected reported campaign results. +60% measured over 30 days; 70% relevance among the first 100 leads within 25 days. Individual outcomes vary.",
  clientsLabel: "Our clients", // v9
  clients: ["Klüber Lubrication", "OKS"], // v9
};

export const faq = {
  index: "09",
  label: "FAQ",
  title: "Is Zephra right for you?", // v9
  body: "Built for businesses where customer acquisition goes beyond the first visit: enquiries, quotes, consultations, appointments and longer sales journeys.", // v9
  pricingTitle: "Fixed monthly subscription.", // v9
  pricingText: "Ad spend is separate.", // v9
  pricing: { label: "View pricing →", href: links.pricing },
  industries: { label: "Explore industry use cases →", href: links.industries },
  items: [
    {
      q: "Is Zephra software or an agency?",
      // Composed from LOCKED §17 product description and v9 FAQ
      a: "Software. Zephra is an AI-powered performance marketing platform that helps create, manage and improve paid acquisition across Google, Meta and LinkedIn. It can work alongside your team or agency.",
    },
    {
      q: "How does Zephra use AI?",
      // LOCKED §13
      a: "AI that earns the right to act. Zephra can recommend and execute supported actions within your controls. When evidence is weak, review, investigate or wait can be the right decision.",
    },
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
      q: "How is it different from Google or Meta's AI?",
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
  index: "10",
  label: "Get started",
  title: "Make growth work better.", // LOCKED §01 tagline
  body: "See what is working in your ad account, what is not, and what to change next.", // NEW, derived from the §17 Decision hook
  primary: primaryCta,
  secondary: { label: "Book a demo →", href: links.demo },
  trustline: "10 to 15 min · Account connection required · No campaign changes", // v9
};

export const footer = {
  tagline: "Make growth work better.", // LOCKED §01
  mission: "Connecting intelligence. Orchestrating growth.", // LOCKED §01 mission sign-off
  columns: [
    {
      title: "Product",
      links: [
        { label: "How it works", href: "#system" },
        { label: "Capabilities", href: "#capabilities" },
        { label: "Trust & control", href: "#governance" },
        { label: "Pricing", href: links.pricing },
      ],
    },
    {
      title: "Explore",
      links: [
        { label: "Who it's for", href: links.industries },
        { label: "Product preview", href: "#product" },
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

/** Section ids in page order. The 3D world keys its camera shots off these (data-world="<id>"). */
export const sectionOrder = [
  "hero",
  "problem",
  "system",
  "product",
  "capabilities",
  "governance",
  "audience",
  "proof",
  "faq",
  "close",
] as const;
export type SectionId = (typeof sectionOrder)[number];

// Verified facts & consistent commercial scope for Matrix Building Waterproofing Fixing LLC

export const MATRIX_ASSETS = {
  logoBlack: "/matrix/logo-black.webp",
  logoWhite: "/matrix/logo-white.png",
  heroImg: "/matrix/projects/matrix-project-hero.jpg",
  websiteUrl: "https://matrixbldg.com/",
  firstBitCaseStudyUrl:
    "https://firstbit.ae/blog/case-studies/how-firstbit-erp-enabled-making-vital-decisions-on-time-at-matrix/",
};

export const MATRIX_COMPANY = {
  legalName: "Matrix Building Waterproofing Fixing LLC",
  shortName: "Matrix Waterproofing",
  established: "2015",
  hq: "Dubai, UAE",
  address: "Office No. 203, Dar Al Wuhaidiya, Near Mamzar Centre, Dubai",
  ajmanAddress: "The Black Square, Al Rashideya 1, Ajman",
  contactName: "Majid Mohammed",
  contactTitle: "Business Development Manager",
  contactEmail: "majid@matrixbldg.com",
  contactMobile: "+971 50 443 1774",
  publicPhones: ["+971 50 443 1774", "+971 56 144 3960", "+971 50 768 1780"],
  publicEmail: "info@matrixbldg.com",
  directorName: "Shiyad Rasheed",
  directorTitle: "Director",
  offices: ["Dubai", "Ajman", "Abu Dhabi", "Dammam (KSA)", "Oman", "Trivandrum"],
  officeHours: "Mon–Fri 8:00 AM–5:00 PM · Sat 8:00 AM–2:00 PM GST",
  ajmanGbpRating: "4.6★ (39 Google Reviews — Ajman)",
  notableClients: [
    "Dubai Customs",
    "Abu Dhabi Airport Company (ADAC)",
    "Expo Centre Sharjah",
    "Bishah Steel Industries (KSA)",
    "Ajman Free Zone",
    "Jotun",
    "Landmark Group",
    "Al Ghurair Trading",
    "Abu Dhabi Equestrian Club",
    "Ajmal Perfume",
    "ATTCO Cargo",
    "CWT – SML Logistics",
    "Globelink West Star Shipping",
    "Hellmann Calipar Healthcare Logistics",
  ],
  erpSystem: "FirstBit ERP",
};

export const PROPOSAL_METADATA = [
  { label: "Prepared For", value: "Matrix Building Waterproofing Fixing LLC" },
  { label: "Management Review", value: "Majid Mohammed & Director Shiyad Rasheed" },
  { label: "Connects Alongside", value: "FirstBit ERP + Your Upcoming Website Launch" },
  { label: "Rollout Window", value: "2–4 Weeks · Approved on Staging Before Go-Live" },
];

export const EXECUTIVE_SUMMARY_POINTS = [
  {
    title: "Built Around What Matrix Already Has",
    text: "You already run FirstBit ERP for internal projects and accounting, maintain your own digital marketing team, and have a brand-new website ready for launch after peak season. Nothing here asks you to replace any of those systems.",
  },
  {
    title: "What We Plug In From Day One",
    text: "Before your new site launches, we connect a 24/7 Website Technical Assistant Bot, commercial m² Cool-Roof Estimator, 7-step FirstBit lead sync with existing-client duplicate protection, automated quote email follow-ups, GCC tender tracking, and busy-hour call handling.",
  },
  {
    title: "Practical Return on Investment",
    text: "At standard UAE commercial contract values, winning or recovering just one mid-size warehouse contract per quarter covers the entire Phase-1 setup ($3,000 USD) roughly five times over.",
  },
];

export const ROI_SENSITIVITY_SCENARIOS = [
  {
    scenario: "Conservative Case",
    cadence: "1 saved or new contract / quarter",
    assumedJobBand: "55,000 AED (~$15,000 USD) scope",
    quarterlyImpact: "+55,000 AED revenue impact",
    paybackSummary: "Phase-1 ($3,000 USD / 11,018 AED) recouped ~5x from one job.",
  },
  {
    scenario: "Steady Run-Rate",
    cadence: "1 commercial contract / month",
    assumedJobBand: "85,000 AED (~$23,145 USD) average",
    quarterlyImpact: "+255,000 AED quarterly pipeline",
    paybackSummary: "Full Suite + Monthly Ops remains under 7% of contract volume.",
  },
  {
    scenario: "Peak Season Expansion",
    cadence: "2–3 larger warehouse / plant contracts / qtr",
    assumedJobBand: "150,000+ AED multi-bay jobs",
    quarterlyImpact: "+300,000 to +450,000 AED potential",
    paybackSummary: "Driven by direct buyer outreach, tender alerts & SEO/AEO/GEO reach.",
  },
];

export interface DiagnosticCard {
  index: string;
  tag: string;
  headline: string;
  finding: string;
  commercialImpact: string;
}

export const AUDIT_BASELINE_CARDS: DiagnosticCard[] = [
  {
    index: "01",
    tag: "New Website Launch Ready",
    headline: "Upgrade Visitor Conversion Before Launch",
    finding:
      "You already built a new website waiting for post-peak launch. Plain contact forms alone still push facility visitors to ring +971 50 443 1774 manually with basic sizing questions.",
    commercialImpact:
      "Adding our 24/7 Website Assistant Bot, m² Cool-Roof Estimator, and Two-Step Inspection Intake qualifies visitors automatically before your team picks up the phone.",
  },
  {
    index: "02",
    tag: "FirstBit ERP & CRM Loop",
    headline: "Automate External Pipeline & Stalled Quotes",
    finding:
      "FirstBit ERP already handles accounting, inventory, and project tracking well. However, capturing off-site commercial enquiries, protecting existing accounts, and chasing open quotes still eat up staff hours.",
    commercialImpact:
      "We feed structured briefs straight into FirstBit (with strategic client duplicate protection) and run polite Day 3 / 7 / 14 email check-ins on pending quotations.",
  },
  {
    index: "03",
    tag: "GCC Search & Peak Call Load",
    headline: "Capture Search, AI Answers & Overflow Calls",
    finding:
      "Your Ajman listing holds 4.6★ (39 reviews), while corporate procurement across Dubai, Abu Dhabi & Dammam increasingly checks Google AND AI engines — and peak-season calls often land while estimators are busy.",
    commercialImpact:
      "Our SEO, AEO & GEO framework + review automation builds search dominance alongside 2,000 mins/mo overflow call coverage.",
  },
];

export interface SystemPillar {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  audienceNeed: string;
  summary: string;
  deliverables: string[];
  metricLabel: string;
  metricValue: string;
  demoTabHint: "calculator" | "crm" | "voice" | "recovery";
}

export const SYSTEM_PILLARS: SystemPillar[] = [
  {
    id: "website-iq",
    number: "01",
    shortTitle: "Website Bot, Calculator & Intake",
    title: "24/7 Website Assistant Bot, Cool-Roof Estimator & Two-Step Form",
    audienceNeed: "Embeds directly onto your upcoming website launch — zero rebuild needed.",
    summary:
      "Gives facility managers immediate answers via a Matrix-trained Website Assistant Bot, estimates indicative budget & HVAC relief by m², and captures structured site-visit briefs cleanly.",
    deliverables: [
      "24/7 Website Technical Assistant Bot answering Cool Roof, Metal, Concrete & Flooring questions",
      "Commercial Surface & HVAC Cooling Savings Calculator (m² / sq.ft, AED / USD)",
      "One-click Instant Branded Estimate PDF exported directly by facility buyers for internal approval",
      "Two-step inspection request capturing city, roof substrate, area & timing",
    ],
    metricLabel: "Plug-In Scope",
    metricValue: "Bot + Estimator + Booking Form",
    demoTabHint: "calculator",
  },
  {
    id: "firstbit-crm",
    number: "02",
    shortTitle: "FirstBit ERP Lead Pipeline",
    title: "Clean CRM Sync, Territory Routing & Existing Client Protection",
    audienceNeed: "Works with FirstBit ERP via API, webhook bridge, or approved import.",
    summary:
      "Formats every incoming enquiry (Web Bot, Calculator, Outbound Email, Call Desk), checks existing strategic Matrix accounts so they are never cold-pitched, and routes to the right GCC branch.",
    deliverables: [
      "Days 1–3 review of live FirstBit ERP fields, quotation stages & IT connector support",
      "Duplicate client check (protects Dubai Customs, ADAC, Jotun, Al Ghurair automatically)",
      "Automatic branch routing across Dubai, Ajman, Abu Dhabi, Dammam (KSA) & Oman",
      "Clear source attribution showing which channels generate awarded jobs inside FirstBit",
    ],
    metricLabel: "CRM Integration",
    metricValue: "Duplicate Shield + Branch Sync",
    demoTabHint: "crm",
  },
  {
    id: "quote-recovery",
    number: "03",
    shortTitle: "Pending Quote & Sales Follow-Up",
    title: "Automated Quote Recovery Emails & Pipeline Prioritization",
    audienceNeed: "Recovers already-quoted opportunities consistently during peak months.",
    summary:
      "Open commercial quotations waiting on buyer decision receive polite, technical email check-ins at Day 3, Day 7, and Day 14 — pausing automatically once a customer replies.",
    deliverables: [
      "Day 3 / Day 7 / Day 14 email recovery sequence clarifying specs & offering walkdowns",
      "Executive ROI Attribution Digest linking enquiry source → FirstBit quote → awarded AED",
      "Past-client seasonal reactivation emails turning 10+ years of projects into repeat maintenance",
      "100% corporate email automation — reliable, clean, and zero messaging app bans",
    ],
    metricLabel: "Follow-Up Method",
    metricValue: "Email-Native · Auto-Pause",
    demoTabHint: "recovery",
  },
  {
    id: "buyer-acquisition",
    number: "04",
    shortTitle: "GCC Buyer Outreach & Tenders",
    title: "Industrial Decision-Maker Outreach & 6 Regional Tender Portals",
    audienceNeed: "Reaches logistics parks, cold storage, malls & FM heads across UAE & KSA.",
    summary:
      "Runs verified B2B email outreach on separate warmed domains alongside organized tender monitoring across major UAE and Saudi free-zone, developer, and public procurement portals.",
    deliverables: [
      "150–200 verified warehouse, facility & procurement contacts targeted monthly",
      "Dedicated sending domains protecting @matrixbldg.com primary sender health",
      "Tender & vendor monitoring: Jafza, Dubai eSupply, Imdaad, Aldar, Emaar, Modon & Etimad",
      "Qualified commercial replies routed into FirstBit only after requirement verification",
    ],
    metricLabel: "Regional Coverage",
    metricValue: "UAE & KSA Commercial Portals",
    demoTabHint: "recovery",
  },
  {
    id: "voice-reception",
    number: "05",
    shortTitle: "Peak-Season Call Desk",
    title: "Busy & After-Hours Call Coverage (2,000 Mins/Mo Capacity)",
    audienceNeed: "Keeps quoting and meetings uninterrupted when phone lines ring constantly.",
    summary:
      "When main lines are busy or unanswered after hours, a trained business voice desk scopes caller city, roof m², and leak urgency cleanly, emailing an instant brief and logging FirstBit.",
    deliverables: [
      "Clear business script collecting caller name, free zone/city, area m² & leak severity",
      "Instant summary email & CRM task dispatched to Dubai, Ajman, or KSA estimators",
      "Activates strictly on busy/missed lines — existing company numbers stay untouched",
      "2,000 managed minutes/month capacity on Full Support (~1,000 typical calls/mo)",
    ],
    metricLabel: "Monthly Capacity",
    metricValue: "2,000 Managed Minutes",
    demoTabHint: "voice",
  },
  {
    id: "seo-reviews",
    number: "06",
    shortTitle: "SEO, AEO, GEO & Google Reviews",
    title: "Search (SEO), AI Answers (AEO/GEO) & Verified Google Review Loop",
    audienceNeed: "Multiplies organic reach alongside your existing digital marketing team.",
    summary:
      "Pairs traditional search ranking (SEO), Google AI Overview visibility (AEO), and LLM engine recommendations (GEO — ChatGPT / Gemini / Perplexity) with automated Google review collection.",
    deliverables: [
      "Commercial keyword & service-city SEO roadmap across Dubai, Abu Dhabi & Dammam",
      "AEO & GEO structured schema setup so AI search tools recommend Matrix for GCC roofs",
      "Automated Google Business review email requests sent after signed project handover",
      "Listing & NAP alignment multiplying Ajman's 4.6★ (39 reviews) reputation region-wide",
    ],
    metricLabel: "Search Pillars",
    metricValue: "SEO + AEO + GEO + Reviews",
    demoTabHint: "calculator",
  },
];

export interface PricingLineItem {
  code: string;
  module: string;
  standaloneUsd: number;
  bundledAllocationUsd: number;
  whatItCovers: string;
  inPhaseOne: boolean;
}

// EXACT CONSISTENT MATH ACROSS ALL TABLES & PACKAGES:
// Phase-1 (M-01 + M-02 + M-03) = $950 + $1,350 + $700 = $3,000 USD ($4,600 Standard)
// Full Suite (M-01 .. M-06) = $3,000 + ($650 + $500 + $350) = $4,500 USD ($7,900 Standard)
export const PRICING_LINE_ITEMS: PricingLineItem[] = [
  {
    code: "M-01",
    module: "Website Bot, Cooling Calculator & Instant Quote PDF Generator",
    standaloneUsd: 1400,
    bundledAllocationUsd: 950,
    whatItCovers:
      "24/7 Website Assistant Bot, m² Cool-Roof & HVAC estimator (AED/USD), instant 1-click branded Estimate PDF export for commercial buyers, and Two-Step Inspection Booking Form on your new website.",
    inPhaseOne: true,
  },
  {
    code: "M-02",
    module: "FirstBit ERP Lead Pipeline, Duplicate Guard & Attribution View",
    standaloneUsd: 2100,
    bundledAllocationUsd: 1350,
    whatItCovers:
      "Week 1 FirstBit field review, automated sync connector, duplicate protection for strategic accounts (Dubai Customs, ADAC, Jotun, Al Ghurair), branch routing, and source-to-revenue management visibility.",
    inPhaseOne: true,
  },
  {
    code: "M-03",
    module: "Automated Quote Recovery, Executive Digests & Past-Client Renewals",
    standaloneUsd: 1100,
    bundledAllocationUsd: 700,
    whatItCovers:
      "Day 3, Day 7, and Day 14 email follow-ups for open quotations, executive open-quote priority digests, and automated seasonal reactivation across Matrix's past commercial project list.",
    inPhaseOne: true,
  },
  {
    code: "M-04",
    module: "GCC Buyer Outreach & 6 Tender Portal Monitoring",
    standaloneUsd: 1400,
    bundledAllocationUsd: 650,
    whatItCovers:
      "Warmed secondary outreach domains protecting @matrixbldg.com, UAE/KSA facility outreach setup, and monitoring across Jafza, eSupply, Imdaad, Aldar, Emaar, Modon & Etimad.",
    inPhaseOne: false,
  },
  {
    code: "M-05",
    module: "Peak-Season Busy & After-Hours Call Desk Setup",
    standaloneUsd: 1200,
    bundledAllocationUsd: 500,
    whatItCovers:
      "Overflow voice qualification script (city, m², leak urgency), instant summary emails, and CRM logging when main lines are busy (subject to UAE carrier forwarding check).",
    inPhaseOne: false,
  },
  {
    code: "M-06",
    module: "GCC SEO / AEO / GEO Blueprint & Google Review Automation",
    standaloneUsd: 700,
    bundledAllocationUsd: 350,
    whatItCovers:
      "Commercial SEO, AEO & GEO roadmap for your marketing team across all 5 branches plus automated post-handover Google review email invites.",
    inPhaseOne: false,
  },
];

export const ENTRY_PACKAGES = [
  {
    id: "full-partner",
    name: "Complete 6-Module Package",
    badge: "FULL SUITE · 43% BUNDLE DISCOUNT",
    anchorUsd: 7900,
    priceUsd: 4500,
    splitNote: "$2,250 USD kickoff + $2,250 USD on staging approval",
    bonusNote: "Includes Month 1 Full Support & 2,000 Peak Call Mins FREE ($590 value)",
    highlights: [
      "All 6 modules (M-01 to M-06) built end-to-end",
      "Website Bot & Calculator + FirstBit Sync + Quote Recovery",
      "GCC Outreach + 6 Tender Portals + Call Desk + SEO/AEO/GEO & Reviews",
      "First 30 days live monthly operations included at $0",
    ],
  },
  {
    id: "phase-one",
    name: "Phase-1 Core Revenue Package",
    badge: "ESSENTIAL START · SAVE $1,600",
    anchorUsd: 4600,
    priceUsd: 3000,
    splitNote: "$1,500 USD kickoff + $1,500 USD on staging approval",
    bonusNote: "Upgrade anytime to Outreach, Call Desk & SEO/AEO/GEO for the $1,500 difference",
    highlights: [
      "Core 3 revenue modules (M-01, M-02, M-03)",
      "24/7 Website Assistant Bot, Cooling Calculator & Form on your new site",
      "FirstBit ERP Lead Sync & Strategic Account Duplicate Guard",
      "Automated Day 3 / Day 7 / Day 14 Pending Quote Recovery",
    ],
  },
];

export const MONTHLY_PLANS = [
  {
    id: "core-ops",
    name: "Core CRM Sync, Recovery & Buyer Ops",
    monthlyUsd: 390,
    badge: "CORE MONTHLY SUPPORT",
    summary:
      "Keeps your Website Bot & FirstBit sync running reliably, runs Day 3/7/14 quote recovery, researches 150–200 GCC facility accounts monthly, and supports SEO/AEO/GEO reviews.",
    breakdown: [
      { label: "FirstBit Integration, Bot Hosting & Ongoing Uptime", cost: "$130" },
      { label: "GCC Facility Prospect Research (150–200 Firms/Mo) & Outreach", cost: "$160" },
      { label: "Quote Recovery, Google Reviews & SEO/AEO/GEO Tracking", cost: "$100" },
    ],
  },
  {
    id: "full-voice",
    name: "Full Suite + Peak Call Desk (2,000 Mins/Mo)",
    monthlyUsd: 590,
    badge: "MONTH 1 INCLUDED FREE ON $4,500 BUILD",
    summary:
      "Everything in Core Ops plus 2,000 managed overflow call minutes per month (~1,000 busy/missed calls logged cleanly).",
    breakdown: [
      { label: "Core FirstBit Sync, Bot, Quote Recovery, SEO/AEO/GEO & Outreach", cost: "$390" },
      { label: "Peak Call Desk + 2,000 Managed Overflow Minutes/Mo", cost: "$200" },
    ],
  },
];

export const FIRSTBIT_VS_GROWTH_MATRIX = [
  {
    area: "Internal Quotes, Project Costing & Accounting",
    firstBitHandles: "Already handled cleanly inside FirstBit ERP",
    ojasGridAdds: "Stays 100% inside FirstBit — zero disruption",
  },
  {
    area: "Website Visitor Conversion & Instant Quote PDF",
    firstBitHandles: "Passive office ERP — no customer-facing estimator or PDF generator",
    ojasGridAdds: "24/7 Assistant Bot, m² Cooling Estimator & 1-Click Branded Estimate PDF",
  },
  {
    area: "External Outbound Buyers & 6 GCC Tender Portals",
    firstBitHandles: "Tracks entered enquiries only — does not prospect new buyers",
    ojasGridAdds: "150–200 monthly facility contacts + Jafza/eSupply/Imdaad/Aldar/Modon/Etimad tracking",
  },
  {
    area: "Pending Quote Nudges & Past-Client Renewals",
    firstBitHandles: "Stores quote records — relies on staff to manually call/email",
    ojasGridAdds: "Automated Day 3/7/14 polite email follow-ups + seasonal maintenance reactivations",
  },
  {
    area: "Busy / Missed Calls During Peak Season",
    firstBitHandles: "Cannot answer incoming calls when mobile lines are occupied",
    ojasGridAdds: "2,000 mins/mo Call Desk qualifying m²/city & logging notes cleanly",
  },
];

export const RISK_GOVERNANCE_ITEMS = [
  {
    label: "100% Matrix Ownership",
    detail:
      "Every web form, bot script, domain, campaign setup, and FirstBit customer record stays strictly owned by Matrix from Day 1.",
  },
  {
    label: "Zero Infrastructure Replacement",
    detail:
      "FirstBit ERP, your upcoming website launch, business phone lines, and your marketing team stay intact.",
  },
  {
    label: "Staging Sign-Off Before Final Payment",
    detail:
      "The second 50% build milestone releases only after Matrix tests and approves the working staging Bot, Calculator, and FirstBit sync.",
  },
  {
    label: "Clear Telecom & Ad Spend Rules",
    detail:
      "Paid media budgets remain directly under your team. UAE carrier DID/forwarding fees (if required by Etisalat/du) pass through at carrier cost.",
  },
];

export const FIRSTBIT_PIPELINE_STEPS = [
  {
    step: "01",
    title: "Enquiry Captured",
    detail: "Collects project details from Website Bot, Calculator, Two-Step Form, Outbound Reply, or Call Desk.",
  },
  {
    step: "02",
    title: "Project Brief Structured",
    detail: "Standardizes building type, roof area (m²), coating system, city, and timeline.",
  },
  {
    step: "03",
    title: "Commercial Priority Check",
    detail: "Separates large warehouse, cold-storage, and factory RFQs from minor residential requests.",
  },
  {
    step: "04",
    title: "Strategic Client Guard",
    detail: "Checks active accounts so existing clients route straight to their assigned relationship owner.",
  },
  {
    step: "05",
    title: "Sync to FirstBit CRM / ERP",
    detail: "Transfers clean record via supported FirstBit API, webhook bridge, or scheduled import.",
  },
  {
    step: "06",
    title: "Regional Office Assignment",
    detail: "Notifies estimator desks in Dubai, Ajman, Abu Dhabi, Dammam, or Oman immediately.",
  },
  {
    step: "07",
    title: "Pending Quote Follow-Up",
    detail: "Starts polite Day 3/7/14 follow-up emails until quote status moves to Awarded or Closed.",
  },
];

export const MUTUAL_ACTION_PLAN = [
  {
    step: "01",
    phase: "Package Selection & Sign-Off",
    timing: "Today",
    matrixOwner: "Majid / Director Shiyad",
    ojasgridOwner: "OjasGrid Delivery Team",
    outcome: "Confirm Complete Package ($4,500) or Phase-1 ($3,000) and kickoff milestone.",
  },
  {
    step: "02",
    phase: "FirstBit & New Site Access",
    timing: "Days 1–3",
    matrixOwner: "IT / Marketing Contact",
    ojasgridOwner: "Integration Engineer",
    outcome: "Confirm FirstBit fields/import method, new site staging embed, and telecom forwarding check.",
  },
  {
    step: "03",
    phase: "Build & Staging Configuration",
    timing: "Days 4–12",
    matrixOwner: "Logo & Domain Access",
    ojasgridOwner: "Implementation Team",
    outcome: "Configure Bot, Calculator, 2-step form, quote recovery & SEO/AEO/GEO/test CRM mapping.",
  },
  {
    step: "04",
    phase: "Staging Walkdown & Approval",
    timing: "Week 2–3",
    matrixOwner: "Majid & Estimators",
    ojasgridOwner: "Live QA & Adjustments",
    outcome: "Validate live test leads in FirstBit staging; release remaining 50% build milestone.",
  },
  {
    step: "05",
    phase: "Production Launch",
    timing: "Week 3–4",
    matrixOwner: "Marketing & Estimators",
    ojasgridOwner: "Go-Live + Month 1 Ops",
    outcome: "Go live alongside your new site launch, start quote recovery, outreach & tender tracking.",
  },
];

// Full Authentic Service Catalog & Calculator Specs
export interface MatrixServiceSpec {
  id: string;
  name: string;
  shortName: string;
  ratePerSqmLowUsd: number;
  ratePerSqmHighUsd: number;
  coolingKwhPerSqmYear: number;
  surfaceTempDropC: string;
  durabilityNote: string;
  idealFor: string;
  technicalHighlights: string[];
}

export const MATRIX_SERVICE_SPECS: MatrixServiceSpec[] = [
  {
    id: "cool-roof",
    name: "Matrix Cool Roof Heat-Reflective System",
    shortName: "Cool Roof",
    ratePerSqmLowUsd: 9.5,
    ratePerSqmHighUsd: 15.0,
    coolingKwhPerSqmYear: 18.5,
    surfaceTempDropC: "Up to 24.9 °C FLIR Contrast (63° → 38.1°)",
    durabilityNote: "Water-based seamless liquid coat combining waterproofing & thermal reflection",
    idealFor: "Logistics warehouses, cold storage & factories lowering AC load (up to 10-yr warranty)",
    technicalHighlights: [
      "Seamless elastomeric application without stopping indoor operations",
      "Supports solar panel efficiency by lowering roof surface heat",
      "Eliminates ponding-water micro-leaks across flat industrial decks",
    ],
  },
  {
    id: "metal-roof",
    name: "Industrial Metal Roof Waterproofing & Seam Lock",
    shortName: "Metal Roof",
    ratePerSqmLowUsd: 11.0,
    ratePerSqmHighUsd: 18.0,
    coolingKwhPerSqmYear: 14.2,
    surfaceTempDropC: "9–14 °C Thermal & Corrosion Shield",
    durabilityNote: "Fastener encapsulation, lap-seam reinforcement & anti-rust barrier (up to 10-yr design)",
    idealFor: "Steel sheds, airport hangars, free-zone depots & leak-prone seams",
    technicalHighlights: [
      "Seals thermal expansion movement around screw fasteners & ridge laps",
      "Anti-corrosive coat protects steel sheds in coastal UAE & Dammam humidity",
      "Avoids costly roof sheet replacement while extending structure life",
    ],
  },
  {
    id: "concrete-roof",
    name: "Concrete Terrace & Podium Waterproofing",
    shortName: "Concrete Roof",
    ratePerSqmLowUsd: 12.5,
    ratePerSqmHighUsd: 21.0,
    coolingKwhPerSqmYear: 10.5,
    surfaceTempDropC: "7–11 °C Slab Heat Reduction",
    durabilityNote: "Flexible seamless membrane over RCC slabs, expansion joints & parapets",
    idealFor: "Commercial towers, malls, equestrian pavilions & podium decks",
    technicalHighlights: [
      "Bridges hairline shrinkage cracks across exposed GCC concrete roofs",
      "UV-stable topcoat resists blistering under peak summer temperatures",
      "Tight detailing around AC plinths, drains, and parapet walls",
    ],
  },
  {
    id: "heat-insulation",
    name: "Matrix Cool Exterior Wall & Thermal Envelope",
    shortName: "Heat Insulation",
    ratePerSqmLowUsd: 13.0,
    ratePerSqmHighUsd: 22.0,
    coolingKwhPerSqmYear: 21.0,
    surfaceTempDropC: "14–18 °C Wall Heat Drop",
    durabilityNote: "Solar-reflective exterior wall coating reducing indoor chiller strain",
    idealFor: "Cold-chain depots, pharma warehouses & sun-facing perimeter walls",
    technicalHighlights: [
      "Limits conductive heat gain across exposed blockwork and insulated facades",
      "Reduces chiller compressor runtime during peak afternoon heat",
      "Weather-resistant finish built for Gulf coastal sand & humidity",
    ],
  },
  {
    id: "epoxy-flooring",
    name: "Matrix Industrial Epoxy & Polyurethane Flooring",
    shortName: "Flooring System",
    ratePerSqmLowUsd: 16.0,
    ratePerSqmHighUsd: 28.0,
    coolingKwhPerSqmYear: 0,
    surfaceTempDropC: "Heavy Forklift & Chemical Grade",
    durabilityNote: "Dust-free seamless high-build industrial floor coating",
    idealFor: "Manufacturing lines, loading bays, automotive shops & storage floors",
    technicalHighlights: [
      "Withstands heavy forklift traffic, pallet jacks, and oil/chemical spills",
      "Hygienic seamless joint-free finish with safety bay marking options",
      "Rapid cure scheduling around weekend plant maintenance windows",
    ],
  },
];

export const PORTFOLIO_SHOWCASE = [
  {
    id: "gcc-logistics-cool-roof",
    title: "GCC Cold-Chain & Logistics Warehouse Overhaul",
    client: "Ajman Free Zone & Logistics Corridors",
    location: "Ajman / Dubai, UAE",
    system: "Matrix Cool Roof + Metal Seam Waterproofing",
    image: "/matrix/projects/commercial-deck.jpg",
    summary:
      "Multi-bay industrial roof waterproofing and seamless solar-reflective heat insulation applied without halting loading bay operations.",
    proofStat: "Up to 10-Yr System",
  },
  {
    id: "abu-dhabi-equestrian",
    title: "Abu Dhabi Equestrian Club",
    client: "Abu Dhabi Equestrian Club",
    location: "Abu Dhabi, UAE",
    system: "Large-Span Corrugated Roof Restoration",
    image: "/matrix/projects/equestrian-club.jpg",
    summary:
      "Full roof weatherproofing and protective coating across expansive structural pavilions under continuous coastal sun.",
    proofStat: "Complete Seam Seal",
  },
  {
    id: "flir-before-after",
    title: "Measured FLIR Thermal Diagnostics (63.0°C → 38.1°C)",
    client: "Commercial Facility Thermal Inspection",
    location: "UAE Peak Summer Scan",
    system: "Matrix Cool Roof vs Bare Roof Surface",
    image: "/matrix/projects/warehouse-cool-roof.jpg",
    afterImage: "/matrix/projects/industrial-roof-seal.jpg",
    summary:
      "Actual infrared field scans from matrixbldg.com showing bare roof surface reading 63.0°C against cooled coated surfaces at 38.1°C.",
    proofStat: "24.9 °C Reduction",
  },
  {
    id: "spray-membrane-dome",
    title: "Heavy-Duty Commercial Roof Application",
    client: "Aviation, Customs & Industrial Spec",
    location: "Dubai, Sharjah & Dammam (KSA)",
    system: "Seamless Spray & Elastomeric Protection",
    image: "/matrix/projects/matrix-project-hero.jpg",
    summary:
      "Certified applicators handling complex domes, AC plinths, and large industrial sheds across the UAE and Saudi Arabia.",
    proofStat: "Est. 2015 · GCC",
  },
];

export const VERIFIED_GOOGLE_REVIEWS = [
  {
    reviewer: "Commercial Warehouse Client",
    location: "Ajman (4.6★ / 39 Google Reviews)",
    text: "Very professional execution from inspection to final coating — stopped recurring roof leaks across our warehouse bays while noticeably cooling inside temperatures.",
  },
  {
    reviewer: "Industrial Facility Manager",
    location: "UAE Operations",
    text: "Responsive site team, clear communication throughout the project, and zero disruption to daily loading operations below.",
  },
  {
    reviewer: "Commercial Property Maintenance",
    location: "Northern Emirates",
    text: "Thorough leak diagnostics and solid workmanship backed by clear warranty documentation.",
  },
];

export const DEMO_PRESETS = [
  {
    id: "al-quoz",
    label: "Al Quoz Logistics Warehouse",
    city: "Dubai (Al Quoz)",
    areaSqm: 4500,
    serviceId: "metal-roof",
    urgency: "Pre-Summer Thermal & Seam Lock",
  },
  {
    id: "jafza",
    label: "Jafza Cold Storage Facility",
    city: "Dubai (Jafza)",
    areaSqm: 8200,
    serviceId: "cool-roof",
    urgency: "HVAC Load & UV Membrane Upgrade",
  },
  {
    id: "abu-dhabi",
    label: "Abu Dhabi Commercial Podium",
    city: "Abu Dhabi (Mussafah)",
    areaSqm: 3100,
    serviceId: "concrete-roof",
    urgency: "Active Expansion Joint & Terrace Leak",
  },
  {
    id: "dammam",
    label: "Dammam Industrial Plant",
    city: "Dammam (KSA)",
    areaSqm: 6400,
    serviceId: "epoxy-flooring",
    urgency: "Shut-Down Epoxy Resurfacing Window",
  },
];

export const EXISTING_CLIENT_TEST_LIST = [
  {
    company: "Emirates Cold Chain Warehousing LLC",
    status: "NEW PROSPECT",
    accountOwner: "New Territory — Assign to Dubai Estimator",
    isExisting: false,
  },
  {
    company: "Al Ghurair Properties",
    status: "EXISTING ENTERPRISE CLIENT",
    accountOwner: "Route Internally — Strategic Account Desk (No Cold Pitch)",
    isExisting: true,
  },
  {
    company: "Jotun UAE Industrial Logistics",
    status: "EXISTING ENTERPRISE CLIENT",
    accountOwner: "Alert Assigned Matrix Relationship Lead Before Reply",
    isExisting: true,
  },
];

export const VOICE_CALL_SCENARIOS = [
  {
    id: "leak-urgent",
    title: "Jafza Warehouse Manager — Active Metal Roof Leak",
    callerNumber: "+971 52 841 3910",
    duration: "01:42",
    status: "Answered during busy hours · Synced to FirstBit",
    transcript: [
      {
        speaker: "Caller",
        text: "Hello, we have water leaking through two warehouse bays in Jafza South after maintenance works. Can someone inspect tomorrow?",
      },
      {
        speaker: "Matrix Call Desk",
        text: "I can log that straight with our Dubai technical inspection desk right now. Approximately what roof size in square metres are the two bays, and is this metal cladding or concrete?",
      },
      {
        speaker: "Caller",
        text: "Corrugated metal deck, roughly 3,800 square metres total across Bays 4 and 5.",
      },
      {
        speaker: "Matrix Call Desk",
        text: "Noted — 3,800 m² metal roof in Jafza South. I'm flagging our Dubai commercial estimator for a priority callback and emailing you an inspection reference now.",
      },
    ],
    crmSummary: {
      city: "Dubai (Jafza South)",
      system: "Industrial Metal Roof Waterproofing",
      areaSqm: "3,800 m²",
      priority: "HIGH — Active Leak / Tomorrow Morning Slot Requested",
      assignedBranch: "Dubai Office (Dar Al Wuhaidiya)",
    },
  },
  {
    id: "quote-chase",
    title: "Ajman Procurement — Pending Quote Clarification",
    callerNumber: "+971 55 219 7740",
    duration: "01:18",
    status: "Logged against Quote Ref #MX-AJM-408",
    transcript: [
      {
        speaker: "Caller",
        text: "Hi, our finance director is reviewing the Cool Roof proposal you sent two weeks ago for our Ajman Free Zone unit. Does it require shutting down warehouse AC?",
      },
      {
        speaker: "Matrix Call Desk",
        text: "No shutdown is required for exterior Cool Roof coating — operations continue normally inside. Would you like our Ajman estimator to resend the revised spec sheet to your finance team?",
      },
      {
        speaker: "Caller",
        text: "Yes, please email it before 3 PM today so we can finalize approval this week.",
      },
      {
        speaker: "Matrix Call Desk",
        text: "Confirmed. I've tagged your Ajman reference in FirstBit as Finance Review Ready and dispatched a note to your account lead.",
      },
    ],
    crmSummary: {
      city: "Ajman Free Zone",
      system: "Matrix Cool Roof Heat-Reflective System",
      areaSqm: "2,600 m²",
      priority: "CLOSING STAGE — Finance Sign-Off Ready",
      assignedBranch: "Ajman Branch Team",
    },
  },
];

export const GCC_OPPORTUNITY_SOURCES = [
  {
    portal: "Jafza Registered Contractors & Warehouses",
    region: "Dubai, UAE",
    cadence: "Weekly Warehouse Watch",
    note: "Cold-chain, logistics & free-zone warehouses requiring cool-roof and seam restoration.",
  },
  {
    portal: "Dubai eSupply (Tejari — 40+ Govt Entities)",
    region: "Dubai, UAE",
    cadence: "Daily Tender Monitor",
    note: "Official Dubai Govt procurement for Dubai Municipality, RTA & Customs civil works.",
  },
  {
    portal: "Imdaad FM Vendor & Subcontractor Network",
    region: "UAE Wide",
    cadence: "Bi-Weekly FM Track",
    note: "Facilities Management subcontractor registration for recurring commercial maintenance.",
  },
  {
    portal: "Aldar Properties & Emaar Supplier Portals",
    region: "Abu Dhabi & Dubai",
    cadence: "Vendor Pre-Qualification",
    note: "Major developer portals covering commercial podiums, malls, and managed properties.",
  },
  {
    portal: "Modon Industrial Cities (SAP Ariba) — KSA",
    region: "Dammam / KSA",
    cadence: "Industrial Plant Track",
    note: "Saudi Authority for Industrial Cities covering Dammam manufacturing & warehouse roofs.",
  },
  {
    portal: "Etimad.sa (Saudi Ministry of Finance)",
    region: "Saudi Arabia",
    cadence: "Public Tender Alerts",
    note: "Unified Saudi government facility insulation, thermal & waterproofing tenders.",
  },
];

export const RECOVERY_EMAIL_SEQUENCE = [
  {
    day: "Day 3",
    subject: "Quick technical note on your [Building Name] waterproofing estimate",
    preview:
      "Hi [Name], sharing a quick summary on surface preparation and heat reflectance so your operations team can compare options without pausing loading bays. Let us know if any drawings need updating.",
  },
  {
    day: "Day 7",
    subject: "Estimated cooling impact — [Area] m² Cool Roof / Metal Spec",
    preview:
      "Hi [Name], ahead of warmer months in [City], facilities of similar roof size typically reduce peak slab heat significantly once sealed. Happy to schedule a brief walkdown this week.",
  },
  {
    day: "Day 14",
    subject: "Should we close off Quote #[Ref] for this quarter?",
    preview:
      "Hi [Name], checking whether the [City] roof works moved to next quarter so we keep your file updated in our system. Simply reply with a rough month and we will adjust our schedule.",
  },
];

export const ASSISTANT_FAQ_CHIPS = [
  {
    q: "Do we need to change FirstBit ERP or rebuild our site?",
    a: "Never. FirstBit ERP stays your core system for accounts and projects, and these enquiry tools attach directly onto your upcoming website launch.",
  },
  {
    q: "Can Cool Roof coatings apply without stopping warehouse operations?",
    a: "Yes. Exterior elastomeric and Cool Roof coatings are applied from above, keeping indoor racking, cooling, and operations running normally.",
  },
  {
    q: "Which GCC locations does Matrix cover?",
    a: "Matrix serves Dubai (HQ at Dar Al Wuhaidiya, Mamzar), Ajman (The Black Square), Abu Dhabi, Dammam (KSA), and Oman.",
  },
  {
    q: "Are calculator prices binding quotations?",
    a: "No — calculator figures here give facility teams an indicative budget band based on m² and coating system. Final quotes follow an on-site inspection.",
  },
];

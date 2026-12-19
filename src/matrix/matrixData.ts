// Verified facts & commercial scope for Matrix Building Waterproofing Fixing LLC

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
  { label: "Fits Alongside", value: "FirstBit ERP & Your New Website Launch" },
  { label: "Rollout Window", value: "2–4 Weeks · Staging Approval Before Launch" },
];

export const EXECUTIVE_SUMMARY_POINTS = [
  {
    title: "Where Leads Slip Today",
    text: "Matrix already delivers major industrial work across the UAE and Saudi Arabia, yet incoming web enquiries hit zero qualification forms, open quotes rely on manual follow-ups, and routine phone calls interrupt estimating work.",
  },
  {
    title: "What We Add (Without Rebuilding)",
    text: "Your new website, FirstBit ERP, and marketing team remain untouched. We embed an industrial sizing calculator, route structured leads into FirstBit with client duplicate protection, follow up stalled quotes by email, and cover overflow phone rings.",
  },
  {
    title: "Practical Return on Investment",
    text: "At standard GCC commercial waterproofing values, saving or closing even one mid-size warehouse contract per quarter covers the entire Phase-1 setup ($3,000 USD) roughly five times over.",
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
    paybackSummary: "Supported by GCC buyer outreach & regional tender portal tracking.",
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
    tag: "Enquiry Capture",
    headline: "Direct Mobile Calls Instead of Sized Briefs",
    finding:
      "On the live inspection page (/contact-free-roof-inspection/), visitors currently see no sizing form and mostly call +971 50 443 1774 directly.",
    commercialImpact:
      "Sales and operations staff spend call time collecting basic area and location details while busy.",
  },
  {
    index: "02",
    tag: "Mobile Site Speed",
    headline: "Heavy Legacy Pages on Mobile Data",
    finding:
      "The current public WordPress site carries heavy layout files (~553 KB HTML, 36 scripts, 53 images) on phone browsers — which makes launching your new website a smart move.",
    commercialImpact:
      "Plugging lightweight calculator and enquiry forms into your new site lets facility managers request inspections in under a minute.",
  },
  {
    index: "03",
    tag: "Quotation Follow-Up",
    headline: "Manual Chasing on Pending Estimates",
    finding:
      "FirstBit ERP already handles accounting, inventory, and project tracking reliably, while open commercial proposals still rely on manual reminders during busy seasons.",
    commercialImpact:
      "Automated email check-ins (Day 3, Day 7, Day 14) follow up quoted customers consistently without extra staff workload.",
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
    shortTitle: "Website Calculator & Forms",
    title: "Cool-Roof Estimator & Two-Step Inspection Request",
    audienceNeed: "Attaches cleanly onto your upcoming site — no redesign needed.",
    summary:
      "Gives facility managers an indicative budget band and cooling relief estimate by roof area, then captures building name, city, service type, and visit slot in two quick steps.",
    deliverables: [
      "Cool Roof, Metal, Concrete, Heat Insulation & Epoxy Flooring estimator (m² / sq.ft, AED / USD)",
      "Annual cooling relief illustration based on GCC warehouse roofs",
      "Two-step inspection form capturing building size, city, and project urgency",
      "On-page technical FAQ covering 10-year service design and shutdown-free coating",
    ],
    metricLabel: "Form Specs",
    metricValue: "Area, City, Substrate & Timing",
    demoTabHint: "calculator",
  },
  {
    id: "firstbit-crm",
    number: "02",
    shortTitle: "FirstBit ERP Lead Sync",
    title: "Clean Opportunity Routing & Existing Client Protection",
    audienceNeed: "Connects with FirstBit via supported API, webhook, or approved import.",
    summary:
      "Every web, email, or call enquiry is formatted, checked against existing strategic Matrix clients so active accounts are never cold-pitched, and sent to the matching regional office.",
    deliverables: [
      "Days 1–3 review of your live FirstBit fields, quote stages, and IT connector options",
      "Duplicate client check (flags Dubai Customs, ADAC, Jotun, Al Ghurair automatically)",
      "Branch assignment across Dubai, Ajman, Abu Dhabi, Dammam (KSA), and Oman",
      "Source tracking so management sees which channels generate closed contracts",
    ],
    metricLabel: "Pre-Sync Checks",
    metricValue: "Duplicate & Branch Filter",
    demoTabHint: "crm",
  },
  {
    id: "quote-recovery",
    number: "03",
    shortTitle: "Pending Quote Recovery",
    title: "Polite Email Follow-Ups for Open Estimates",
    audienceNeed: "Follows up pending proposals steadily without hiring inside sales staff.",
    summary:
      "Open quotes waiting on client approval receive scheduled, polite email check-ins at Day 3, Day 7, and Day 14 — stopping automatically once the buyer responds.",
    deliverables: [
      "Three-step technical check-in emails covering spec clarity & inspection revisits",
      "Weekly summary highlighting open high-value commercial proposals",
      "Seasonal preventative maintenance emails for completed roofs before peak heat/rain",
      "Runs over verified business email — clean and reliable for corporate clients",
    ],
    metricLabel: "Channel",
    metricValue: "Email-Based · Auto-Pause",
    demoTabHint: "recovery",
  },
  {
    id: "voice-reception",
    number: "04",
    shortTitle: "Peak-Season Call Desk",
    title: "Busy & After-Hours Call Coverage (2,000 Mins/Mo Capacity)",
    audienceNeed: "Keeps quoting and meetings uninterrupted when phone lines are busy.",
    summary:
      "When primary lines go unanswered or busy, calls forward to a dedicated business desk that notes warehouse size, location, and leak urgency, then sends an email and FirstBit log.",
    deliverables: [
      "Clear business call flow capturing caller name, city/free zone, roof m², and urgency",
      "Instant summary email and CRM task sent to Dubai, Ajman, or KSA estimators",
      "Activates strictly on busy/missed calls — existing business numbers stay unchanged",
      "2,000 managed minutes/month capacity on Full Support (~1,000 typical calls/mo)",
    ],
    metricLabel: "Monthly Capacity",
    metricValue: "2,000 Managed Minutes",
    demoTabHint: "voice",
  },
  {
    id: "buyer-acquisition",
    number: "05",
    shortTitle: "GCC Buyer & Tender Tracking",
    title: "Direct Industrial Outreach & Regional Tender Watchlist",
    audienceNeed: "Targets warehouses, cold storage, and FM groups across UAE & Saudi.",
    summary:
      "Combines decision-maker outreach on separate warmed domains with organized tracking across major UAE and Saudi developer, free-zone, and public procurement portals.",
    deliverables: [
      "150–200 verified UAE/KSA facility, HSE, and procurement contacts monthly",
      "Separate sending domains protecting @matrixbldg.com sender reputation",
      "Portal monitoring across Jafza, eSupply, Imdaad, Aldar, Emaar, Modon & Etimad",
      "Qualified commercial replies routed into FirstBit only after requirement confirmation",
    ],
    metricLabel: "Portals Tracked",
    metricValue: "UAE & Saudi Commercial Portals",
    demoTabHint: "recovery",
  },
  {
    id: "seo-reviews",
    number: "06",
    shortTitle: "Regional Search & Reviews",
    title: "Multi-City Search Checklist & Google Review Loop",
    audienceNeed: "Supports your existing digital marketing team across every branch.",
    summary:
      "Extends Ajman's 4.6★ (39 reviews) local standing to Dubai, Abu Dhabi, and Dammam via search visibility checklists and automated post-completion Google review invites.",
    deliverables: [
      "Automated Google Business review email invites sent after confirmed handover",
      "Industrial keyword checklist shared with your marketing agency/in-house team",
      "Office contact and listing consistency checks across Dubai, Ajman, Dammam & Oman",
      "Works alongside paid ads without altering your team's existing ad ownership",
    ],
    metricLabel: "Regions Covered",
    metricValue: "5 GCC Hubs",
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

// EXACT MATH CHECK:
// Phase-1 (M-01 + M-02 + M-03) = $950 + $1,350 + $700 = $3,000 USD ($4,600 Standard)
// Full Suite (M-01 .. M-06) = $3,000 + ($650 + $500 + $350) = $4,500 USD ($7,900 Standard)
export const PRICING_LINE_ITEMS: PricingLineItem[] = [
  {
    code: "M-01",
    module: "Website Cooling Calculator, Two-Step Form & Service Guide",
    standaloneUsd: 1400,
    bundledAllocationUsd: 950,
    whatItCovers:
      "Commercial m² surface & HVAC savings estimator (AED/USD), two-step inspection request, and on-page service FAQ added cleanly onto your new website.",
    inPhaseOne: true,
  },
  {
    code: "M-02",
    module: "FirstBit ERP Lead Sync & Duplicate Account Guard",
    standaloneUsd: 2100,
    bundledAllocationUsd: 1350,
    whatItCovers:
      "Week 1 FirstBit field check, lead sync connector, duplicate protection for existing corporate clients (Dubai Customs, ADAC, Jotun, Al Ghurair), and GCC branch routing.",
    inPhaseOne: true,
  },
  {
    code: "M-03",
    module: "Automated Pending Quotation Recovery (Email)",
    standaloneUsd: 1100,
    bundledAllocationUsd: 700,
    whatItCovers:
      "Scheduled Day 3, Day 7, and Day 14 check-in emails for open quotations awaiting decision, plus a weekly open-quote summary list for estimators.",
    inPhaseOne: true,
  },
  {
    code: "M-04",
    module: "GCC Warehouse Outreach & Tender Portal Watchlist",
    standaloneUsd: 1400,
    bundledAllocationUsd: 650,
    whatItCovers:
      "Warmed secondary outreach domains, initial UAE/KSA facility manager outreach wave, and portal monitoring setup (Jafza, eSupply, Imdaad, Aldar, Emaar, Modon, Etimad).",
    inPhaseOne: false,
  },
  {
    code: "M-05",
    module: "Peak-Season Busy & After-Hours Call Desk Setup",
    standaloneUsd: 1200,
    bundledAllocationUsd: 500,
    whatItCovers:
      "Call scoping flow (city, roof area, urgency), instant email summary alerts, and FirstBit activity logging when main lines are busy (subject to carrier forwarding check).",
    inPhaseOne: false,
  },
  {
    code: "M-06",
    module: "Multi-City Search Checklist & Google Review Invites",
    standaloneUsd: 700,
    bundledAllocationUsd: 350,
    whatItCovers:
      "Post-project Google review request emails, regional search keyword roadmap for your marketing team, and branch profile alignment.",
    inPhaseOne: false,
  },
];

export const ENTRY_PACKAGES = [
  {
    id: "full-partner",
    name: "Complete 6-Module Package",
    badge: "FULL ROLLOUT · 43% BUNDLE DISCOUNT",
    anchorUsd: 7900,
    priceUsd: 4500,
    splitNote: "$2,250 USD kickoff + $2,250 USD on staging approval",
    bonusNote: "Includes Month 1 Full Support & 2,000 Peak Call Mins FREE ($590 value)",
    highlights: [
      "All 6 modules (M-01 to M-06) built end-to-end",
      "Website Calculator + FirstBit ERP Sync + Quote Recovery",
      "GCC Warehouse Outreach + 6 Tender Portals + Peak Call Desk + Reviews",
      "First 30 days live support included at $0",
    ],
  },
  {
    id: "phase-one",
    name: "Phase-1 Core Revenue Package",
    badge: "ESSENTIAL START · SAVE $1,600",
    anchorUsd: 4600,
    priceUsd: 3000,
    splitNote: "$1,500 USD kickoff + $1,500 USD on staging approval",
    bonusNote: "Add Outreach, Call Desk & Reviews anytime later for the remaining $1,500 difference",
    highlights: [
      "Core 3 revenue modules (M-01, M-02, M-03)",
      "Cooling Calculator & Two-Step Inspection Form on your new site",
      "FirstBit ERP Lead Sync & Strategic Account Duplicate Protection",
      "Automated Day 3 / Day 7 / Day 14 Pending Quote Email Recovery",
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
      "Keeps FirstBit lead sync reliable, maintains Day 3/7/14 quote recovery, and adds 150–200 verified GCC facility contacts monthly.",
    breakdown: [
      { label: "FirstBit Integration Uptime, Hosting & Support", cost: "$130" },
      { label: "GCC Prospect Research (150–200 Firms/Mo) & Outreach", cost: "$160" },
      { label: "Quote Recovery, Review Invites & Monthly Reporting", cost: "$100" },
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
      { label: "Core FirstBit Sync, Quote Recovery & GCC Buyer Ops", cost: "$390" },
      { label: "Peak Call Desk + 2,000 Managed Overflow Minutes/Mo", cost: "$200" },
    ],
  },
];

export const RISK_GOVERNANCE_ITEMS = [
  {
    label: "100% Matrix Ownership",
    detail:
      "All web forms, domains, campaign configurations, and FirstBit customer data stay strictly owned by Matrix from Day 1.",
  },
  {
    label: "Zero Infrastructure Replacement",
    detail:
      "FirstBit ERP, your upcoming website, phone numbers, and internal marketing team stay completely intact.",
  },
  {
    label: "Staging Sign-Off Before Final Payment",
    detail:
      "The second 50% build milestone is billed only after Matrix reviews and approves the live staging forms and FirstBit test sync.",
  },
  {
    label: "Clear Telecom & Ad Spend Rules",
    detail:
      "Ad budgets remain directly with your team. Direct UAE carrier DID/forwarding fees (if required by Etisalat/du) pass through at carrier cost.",
  },
];

export const FIRSTBIT_PIPELINE_STEPS = [
  {
    step: "01",
    title: "Enquiry Captured",
    detail: "Collects project details from Calculator, Inspection Form, Outbound Reply, or Call Desk.",
  },
  {
    step: "02",
    title: "Project Brief Structured",
    detail: "Standardizes building type, roof area (m²), coating system, city, and timeline.",
  },
  {
    step: "03",
    title: "Commercial Priority Check",
    detail: "Separates large warehouse, cold-storage, and factory RFQs from routine small fixes.",
  },
  {
    step: "04",
    title: "Strategic Client Guard",
    detail: "Checks active accounts so existing clients route straight to their relationship owner.",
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
    phase: "FirstBit & Telecom Discovery",
    timing: "Days 1–3",
    matrixOwner: "IT / FirstBit Admin",
    ojasgridOwner: "Integration Engineer",
    outcome: "Confirm FirstBit fields, import/API path, new site staging access, and forwarding support.",
  },
  {
    step: "03",
    phase: "Build & Staging Configuration",
    timing: "Days 4–12",
    matrixOwner: "Logo & Domain Access",
    ojasgridOwner: "Implementation Team",
    outcome: "Configure calculator, 2-step form, quote recovery emails & test CRM mapping.",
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
    outcome: "Go live on new website, activate quote recovery & start GCC outreach/tender tracking.",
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

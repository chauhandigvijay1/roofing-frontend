// Verified facts, authentic assets & structured commercial scope for Matrix Building Waterproofing Fixing LLC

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
  employeeRange: "11–50 specialists",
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
  ajmanGbpRating: "4.6★ (39 Google Reviews — Ajman listing)",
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
  { label: "PREPARED FOR", value: "Matrix Building Waterproofing Fixing LLC" },
  { label: "EXECUTIVE REVIEW", value: "Majid Mohammed & Director Shiyad Rasheed" },
  { label: "EXISTING INFRASTRUCTURE", value: "FirstBit ERP + Queued New Website" },
  { label: "DEPLOYMENT HORIZON", value: "2–4 Weeks · Phased Staging Sign-Off" },
];

export const EXECUTIVE_SUMMARY_POINTS = [
  {
    title: "The Commercial Gap Today",
    text: "Matrix already wins marquee projects across UAE and Saudi Arabia, yet incoming web enquiries hit zero structured qualification forms, pending FirstBit quotes depend on manual callbacks, and peak-season calls interrupt BD and estimating staff.",
  },
  {
    title: "The Layered Plug-In Solution",
    text: "Without replacing your upcoming website, FirstBit ERP, or in-house marketing team, we add an interactive Cool-Roof/surface estimator, 7-step FirstBit sync with strategic client protection, Day 3/7/14 quotation email recovery, and busy-hour call handling.",
  },
  {
    title: "Defensible Financial Payback",
    text: "At typical UAE industrial waterproofing contract values, converting or recovering just one mid-size warehouse job per quarter more than covers the entire Phase-1 build ($2,400 USD) or Full Partner Suite ($4,250 USD).",
  },
];

export const ROI_SENSITIVITY_SCENARIOS = [
  {
    scenario: "Conservative Recovery",
    cadence: "1 recovered/new job per quarter",
    assumedJobBand: "55,000 AED (~$15,000 USD) job",
    quarterlyImpact: "+55,000 AED revenue impact",
    paybackSummary: "Phase-1 ($8,815 AED) recouped ~6x on a single saved quote.",
  },
  {
    scenario: "Expected Operational Run-Rate",
    cadence: "1 additional commercial project / month",
    assumedJobBand: "85,000 AED (~$23,145 USD) avg",
    quarterlyImpact: "+255,000 AED quarterly pipeline",
    paybackSummary: "Full Suite + Monthly Ops remains < 7% of recovered value.",
  },
  {
    scenario: "Peak Summer / Free-Zone Scale",
    cadence: "2–3 larger warehouse / plant contracts / qtr",
    assumedJobBand: "150,000+ AED multi-bay scope",
    quarterlyImpact: "+300,000 to +450,000 AED potential",
    paybackSummary: "Compounded by automated GCC outreach & multi-portal tenders.",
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
    tag: "ENQUIRY CAPTURE",
    headline: "Direct Calls Instead of Project Briefs",
    finding:
      "On the public inspection route (/contact-free-roof-inspection/), visitors currently see zero structured qualification forms and default to calling +971 50 443 1774 directly.",
    commercialImpact:
      "BD leadership fields basic area, city, and substrate questions mid-meeting instead of stepping straight into scoped commercial estimates.",
  },
  {
    index: "02",
    tag: "MOBILE SITE EXPERIENCE",
    headline: "Heavy Legacy Pages During Site Visits",
    finding:
      "The older public WordPress site serves heavy markup (~553 KB HTML, 36 script calls, 53 images) on mobile connections — validating your decision to launch a newer website.",
    commercialImpact:
      "Our lightweight calculator and inspection flow embed cleanly into your upcoming site launch so mobile facility buyers qualify themselves in 60 seconds.",
  },
  {
    index: "03",
    tag: "QUOTATION & FIRSTBIT LOOP",
    headline: "Open Proposals Waiting on Manual Chasing",
    finding:
      "FirstBit ERP already manages accounting, inventory, and project margins effectively, yet pending quotations still depend on manual follow-ups during peak seasonal demand.",
    commercialImpact:
      "Every week an open quote goes un-nudged risks a stalled budget or competitor award. Automated Day 3/7/14 check-ins recover dormant deals silently.",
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
    shortTitle: "Commercial Site Tools",
    title: "Cool-Roof Savings Calculator & Two-Step Inspection Form",
    audienceNeed: "Drops neatly onto your upcoming website — zero rebuild required.",
    summary:
      "Gives facility managers an instant m² project band and annual HVAC relief estimate backed by Matrix's thermal data, then captures city, roof substrate, and visit window in two simple steps.",
    deliverables: [
      "Cool Roof, Metal, Concrete, Exterior Heat Insulation & Epoxy Flooring estimator (m² / sq.ft, AED / USD)",
      "Annual cooling cost offset framing calibrated for UAE warehouse roofs",
      "Two-step inspection form capturing building name, city, area, and timing",
      "Embedded Matrix service guide answering common warranty and non-shutdown questions",
    ],
    metricLabel: "Enquiry Details Captured",
    metricValue: "City, m², Substrate & Urgency",
    demoTabHint: "calculator",
  },
  {
    id: "firstbit-crm",
    number: "02",
    shortTitle: "FirstBit ERP & CRM Sync",
    title: "Structured Lead Delivery & Strategic Account Shield",
    audienceNeed: "Integrates alongside FirstBit via supported API, webhook, or scheduled import.",
    summary:
      "Every web, outbound, or phone enquiry is formatted, checked against existing strategic Matrix accounts so existing clients never receive awkward cold pitches, and assigned to the proper GCC office.",
    deliverables: [
      "Days 1–3 discovery of active FirstBit fields, quote stages, and IT connector support",
      "Existing enterprise guard (flags Dubai Customs, ADAC, Jotun, Al Ghurair automatically)",
      "Branch routing across Dubai, Ajman, Abu Dhabi, Dammam (KSA), and Oman",
      "Clean campaign attribution showing management which channels close real jobs",
    ],
    metricLabel: "Pre-Sync Validation",
    metricValue: "Duplicate + Territory Check",
    demoTabHint: "crm",
  },
  {
    id: "quote-recovery",
    number: "03",
    shortTitle: "Pending Quote Recovery",
    title: "Polite Email Follow-Up for Stalled Proposals",
    audienceNeed: "Follows up quoted facilities consistently without expanding headcount.",
    summary:
      "For quotations awaiting client approval, clean branded email check-ins go out at Day 3, Day 7, and Day 14 — pausing automatically the moment a customer replies or accepts.",
    deliverables: [
      "Three-step technical email sequence covering 10-yr service durability & walkdown slots",
      "Weekly management digest listing open high-m² proposals ready for closing nudge",
      "Periodic preventative inspection emails for completed projects before summer/rain peaks",
      "100% business email delivery — reliable and brand-safe across UAE corporate inboxes",
    ],
    metricLabel: "Follow-Up Reliability",
    metricValue: "Email-Native · Auto-Pause",
    demoTabHint: "recovery",
  },
  {
    id: "voice-reception",
    number: "04",
    shortTitle: "Peak-Season Call Desk",
    title: "Busy & After-Hours Call Coverage (2,000 Mins/Mo Capacity)",
    audienceNeed: "Stops unscreened incoming rings from breaking estimation and client meetings.",
    summary:
      "When primary lines are busy or missed after hours, a trained business voice desk answers callers in clear business English, collects facility city and leak scope, and dispatches instant email + CRM logs.",
    deliverables: [
      "Clear business script collecting caller name, free zone/city, m² scope, and leak urgency",
      "Immediate summary email and FirstBit task note routed to Dubai, Ajman, or KSA reps",
      "Forwards strictly on busy or missed rings — existing company numbers stay untouched",
      "2,000 managed minutes/month capacity on Full Ops (up to ~1,000 overflow calls monthly)",
    ],
    metricLabel: "Monthly Capacity",
    metricValue: "2,000 Managed Minutes",
    demoTabHint: "voice",
  },
  {
    id: "buyer-acquisition",
    number: "05",
    shortTitle: "GCC Buyer & Tender Radar",
    title: "Warehouse Outreach & Regional Vendor Portal Tracking",
    audienceNeed: "Reaches logistics operators, cold storage, and FM procurement teams across GCC.",
    summary:
      "Pairs decision-maker email outreach on dedicated secondary domains with organized monitoring across UAE and Saudi industrial tender/vendor portals.",
    deliverables: [
      "Researched facility, HSE, and procurement heads (150–200 GCC accounts/month)",
      "Secondary warmed domains keeping primary @matrixbldg.com deliverability safe",
      "Structured tender watchlist across Jafza, Dubai eSupply, Imdaad, Aldar, Emaar, Modon & Etimad",
      "Only qualified commercial requirements move cleanly into FirstBit",
    ],
    metricLabel: "Monitored Portals",
    metricValue: "7 Major UAE & KSA Portals",
    demoTabHint: "recovery",
  },
  {
    id: "seo-reviews",
    number: "06",
    shortTitle: "Regional Search & Reviews",
    title: "Multi-City Search Checklist & Verified Google Reviews",
    audienceNeed: "Supports your existing marketing team across every branch office.",
    summary:
      "Replicates Ajman's strong 4.6★ (39 reviews) local credibility into Dubai, Abu Dhabi, and Dammam via search visibility checklists and post-handover Google review invitations.",
    deliverables: [
      "Automated Google Business review email requests triggered after signed project handover",
      "Commercial keyword & industrial service-page roadmap for your digital marketing team",
      "Office address & branch phone consistency review across UAE, Dammam & Oman",
      "Local search and AI-search answer readiness without replacing existing agency retainers",
    ],
    metricLabel: "GCC Offices Supported",
    metricValue: "Dubai, Ajman, AD, KSA, Oman",
    demoTabHint: "calculator",
  },
];

export interface PricingLineItem {
  code: string;
  module: string;
  standaloneUsd: number;
  bundledAllocationUsd: number;
  whatItCovers: string;
  whyThisPrice: string;
  inPhaseOne: boolean;
}

export const PRICING_LINE_ITEMS: PricingLineItem[] = [
  {
    code: "M-01",
    module: "Cool-Roof Calculator, Enquiry Form & Service Guide",
    standaloneUsd: 1350,
    bundledAllocationUsd: 750,
    whatItCovers:
      "Commercial m² surface & HVAC relief estimator (AED/USD), two-step inspection form, and Matrix service Q&A guide added cleanly onto your upcoming site.",
    whyThisPrice:
      "Tailored to all 5 Matrix waterproofing/flooring systems so website visitors qualify themselves before calling.",
    inPhaseOne: true,
  },
  {
    code: "M-02",
    module: "FirstBit ERP / CRM Lead Sync & Duplicate Shield",
    standaloneUsd: 1950,
    bundledAllocationUsd: 1100,
    whatItCovers:
      "Technical field check inside FirstBit, automated sync connector, existing account duplicate guard (Dubai Customs, ADAC, Jotun, Al Ghurair), and GCC branch routing.",
    whyThisPrice:
      "Removes manual estimator data entry while safeguarding strategic corporate client histories inside FirstBit.",
    inPhaseOne: true,
  },
  {
    code: "M-03",
    module: "Automated Pending Quotation Email Recovery",
    standaloneUsd: 1050,
    bundledAllocationUsd: 550,
    whatItCovers:
      "Polite Day 3, Day 7, and Day 14 email check-ins for quoted jobs awaiting decision, plus a weekly executive summary of high-value open proposals.",
    whyThisPrice:
      "Converts existing already-estimated pipeline without hiring extra inside-sales follow-up staff.",
    inPhaseOne: true,
  },
  {
    code: "M-04",
    module: "GCC Buyer Outreach & 7-Portal Tender Watchlist",
    standaloneUsd: 1450,
    bundledAllocationUsd: 800,
    whatItCovers:
      "Secondary warmed outreach domains, initial UAE/KSA warehouse decision-maker campaign, and setup of Jafza, eSupply, Imdaad, Aldar, Emaar, Modon & Etimad monitoring.",
    whyThisPrice:
      "Opens recurring industrial pipeline across UAE and Dammam while shielding your main corporate email domain.",
    inPhaseOne: false,
  },
  {
    code: "M-05",
    module: "Peak-Season Busy & Overflow Call Handling Desk",
    standaloneUsd: 1250,
    bundledAllocationUsd: 650,
    whatItCovers:
      "Busy/missed call flow script, scope extraction (city, area, leak urgency), instant summary email dispatch, and FirstBit note sync (subject to carrier check).",
    whyThisPrice:
      "Bundled below half standalone cost so peak-season calls during meetings capture real job specs cleanly.",
    inPhaseOne: false,
  },
  {
    code: "M-06",
    module: "Regional Search Checklist & Google Review Loop",
    standaloneUsd: 750,
    bundledAllocationUsd: 400,
    whatItCovers:
      "Automated post-completion Google review invitations, regional keyword roadmap for your marketing team, and branch profile alignment.",
    whyThisPrice:
      "Multiplies your Ajman 4.6★ trust signal across Dubai, Abu Dhabi, and Saudi searches.",
    inPhaseOne: false,
  },
];

export const ENTRY_PACKAGES = [
  {
    id: "full-partner",
    name: "Full 6-Module Partner Package",
    badge: "RECOMMENDED · Q1 FOUNDING PARTNER RATE (-45%)",
    anchorUsd: 7800,
    priceUsd: 4250,
    splitNote: "$2,125 USD kickoff + $2,125 USD on staging approval",
    bonusNote: "Includes First 30 Days Full Support + 2,000 Peak Call Mins FREE ($590 value)",
    highlights: [
      "Complete 6-module suite (M-01 to M-06) built end-to-end",
      "Calculator + FirstBit ERP Sync + Day 3/7/14 Quote Recovery",
      "GCC Warehouse Outreach + 7 Tender Portals + Peak Call Desk + Review Loop",
      "Zero monthly retainer payable during your first 30 live days",
    ],
  },
  {
    id: "phase-one",
    name: "Phase-1 Essential Plug-In",
    badge: "LOW-RISK STARTER OPTION",
    anchorUsd: 4350,
    priceUsd: 2400,
    splitNote: "$1,200 USD kickoff + $1,200 USD on staging approval",
    bonusNote: "Upgrade anytime to Voice & Full Outreach by paying only the package difference",
    highlights: [
      "Core 3 revenue modules (M-01, M-02, M-03)",
      "Cool-Roof Calculator & Two-Step Intake added cleanly to your site",
      "FirstBit ERP / CRM Sync & Strategic Account Duplicate Shield",
      "Automated Day 3 / 7 / 14 Pending Quote Email Recovery",
    ],
  },
];

export const MONTHLY_PLANS = [
  {
    id: "core-ops",
    name: "Core CRM Sync, Recovery & Buyer Ops",
    monthlyUsd: 390,
    badge: "LEAN OPERATIONS PLAN",
    summary:
      "Maintains daily FirstBit sync, runs Day 3/7/14 quotation recovery, and researches 150–200 verified GCC warehouse/industrial accounts monthly.",
    breakdown: [
      {
        label: "FirstBit Integration Uptime, Hosting & Engineering Support",
        cost: "$130",
        why: "Keeps enquiry forms, server uptime, and CRM lead sync dependable daily.",
      },
      {
        label: "GCC Facility Prospect Research & B2B Email Outreach",
        cost: "$160",
        why: "Compiles 150–200 verified UAE/KSA facility contacts monthly and manages sender health.",
      },
      {
        label: "Quote Recovery, Google Review Automation & Reporting",
        cost: "$100",
        why: "Runs open proposal follow-ups, review emails, and monthly lead source summary.",
      },
    ],
  },
  {
    id: "full-voice",
    name: "Full Suite + Peak Call Desk (2,000 Mins/Mo)",
    monthlyUsd: 590,
    badge: "COMPLETE COVERAGE · FIRST 30 DAYS INCLUDED FREE ON FULL BUILD",
    summary:
      "Everything in Core Ops PLUS 2,000 managed overflow voice minutes/month (~1,000 busy/after-hours calls handled cleanly).",
    breakdown: [
      {
        label: "All Core CRM Sync, Quote Recovery & GCC Buyer Operations",
        cost: "$390",
        why: "Full lead capture, FirstBit sync, buyer outreach, tender checks, and quote recovery.",
      },
      {
        label: "Peak Call Desk Handling + 2,000 Managed Overflow Minutes/Mo",
        cost: "$200",
        why: "Covers ~1,000 two-minute overflow calls monthly with email & CRM notes (capped cleanly at 2,000 mins to avoid surprise telecom overages).",
      },
    ],
  },
];

export const RISK_GOVERNANCE_ITEMS = [
  {
    label: "100% Matrix Asset Ownership",
    detail: "Every form, domain, workflow configuration, and FirstBit customer record remains strictly owned by Matrix from Day 1.",
  },
  {
    label: "Zero Infrastructure Replacement",
    detail: "FirstBit ERP, your upcoming website launch, existing phone lines, and your marketing team stay untouched.",
  },
  {
    label: "Staging Approval Gate Before Go-Live",
    detail: "Second 50% build milestone releases only after Matrix validates the working staging calculator and test CRM sync.",
  },
  {
    label: "Transparent Third-Party Boundaries",
    detail: "Ad spend stays under your team; UAE telecom DID/forwarding charges (if required by Etisalat/du) pass through strictly at carrier cost.",
  },
];

export const FIRSTBIT_PIPELINE_STEPS = [
  {
    step: "01",
    title: "Enquiry Captured",
    detail: "Collects facility specs from Calculator, Inspection Form, Outbound Reply, or Call Desk.",
  },
  {
    step: "02",
    title: "Project Brief Structured",
    detail: "Standardizes building type, roof area (m²), system category, city, and timeline.",
  },
  {
    step: "03",
    title: "Commercial Priority Check",
    detail: "Flags large industrial, cold-storage, and podium tenders ahead of routine small fixes.",
  },
  {
    step: "04",
    title: "Strategic Client Shield",
    detail: "Checks active client list so strategic accounts route directly to their relationship lead.",
  },
  {
    step: "05",
    title: "Sync to FirstBit CRM / ERP",
    detail: "Pushes clean structured entry via FirstBit API, webhook bridge, or approved import format.",
  },
  {
    step: "06",
    title: "GCC Office Assignment",
    detail: "Notifies regional estimator desks in Dubai, Ajman, Abu Dhabi, Dammam, or Oman.",
  },
  {
    step: "07",
    title: "Pending Quote Check-Ins",
    detail: "Starts polite Day 3/7/14 follow-up emails until quote status moves to Awarded or Closed.",
  },
];

export const MUTUAL_ACTION_PLAN = [
  {
    step: "01",
    phase: "Scope & Option Sign-Off",
    timing: "Today",
    matrixOwner: "Majid / Director Shiyad",
    ojasgridOwner: "OjasGrid Delivery Lead",
    outcome: "Confirm Full Partner Package ($4,250) or Phase-1 ($2,400) & kickoff milestone.",
  },
  {
    step: "02",
    phase: "FirstBit & Telecom Discovery",
    timing: "Days 1–3",
    matrixOwner: "IT / FirstBit Admin",
    ojasgridOwner: "Integration Engineer",
    outcome: "Confirm FirstBit fields, import/API path, new site staging access, and forwarding check.",
  },
  {
    step: "03",
    phase: "Calculator, Recovery & CRM Build",
    timing: "Days 4–12",
    matrixOwner: "Domain / Logo Assets",
    ojasgridOwner: "Full Technical Build",
    outcome: "Configure calculator, 2-step form, quote follow-up sequence & test CRM mapping.",
  },
  {
    step: "04",
    phase: "Staging Walkdown & Approval",
    timing: "Week 2–3",
    matrixOwner: "Majid & Sales Estimators",
    ojasgridOwner: "Live QA & Adjustments",
    outcome: "Run live test leads into FirstBit staging; release remaining 50% milestone on approval.",
  },
  {
    step: "05",
    phase: "Production Launch & Handoff",
    timing: "Week 3–4",
    matrixOwner: "Marketing & Estimators",
    ojasgridOwner: "Go-Live + Month 1 Ops",
    outcome: "Embed on new site, launch GCC outreach/portal radar, activate quote recovery.",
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
    durabilityNote: "Eco-friendly seamless liquid coat combining waterproofing & thermal reflection",
    idealFor: "Logistics warehouses, cold storage & factories lowering AC load (up to 10-yr warranty)",
    technicalHighlights: [
      "Seamless elastomeric liquid application without stopping indoor operations",
      "Supports solar panel efficiency by reducing roof ambient temperatures",
      "Eliminates ponding-water micro-leaks across large flat warehouse decks",
    ],
  },
  {
    id: "metal-roof",
    name: "Industrial Metal Roof Waterproofing & Seam Lock",
    shortName: "Metal Roof",
    ratePerSqmLowUsd: 11.0,
    ratePerSqmHighUsd: 18.0,
    coolingKwhPerSqmYear: 14.2,
    surfaceTempDropC: "9–14 °C Thermal & Corrosion Shift",
    durabilityNote: "Fastener encapsulation, lap-seam reinforcement & anti-rust coat (up to 10-yr design)",
    idealFor: "Corrugated steel sheds, airport hangars, free-zone depots & storm-leak bays",
    technicalHighlights: [
      "Seals thermal expansion movement around screw fasteners & ridge laps",
      "Anti-corrosive primer prevents humidity deterioration in Dubai/Jafza/Dammam",
      "Saves costly sheet replacement while extending roof asset life",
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
    durabilityNote: "Flexible seamless membrane over RCC roofs, expansion joints & parapets",
    idealFor: "Commercial towers, retail podiums, equestrian pavilions & staff blocks",
    technicalHighlights: [
      "Bridges hairline shrinkage cracks across exposed GCC concrete slabs",
      "UV-stable top finish resists blistering under summer solar exposure",
      "Clean detailing around MEP AC plinths and parapet flashings",
    ],
  },
  {
    id: "heat-insulation",
    name: "Matrix Cool Exterior Wall & Thermal Envelope",
    shortName: "Heat Insulation",
    ratePerSqmLowUsd: 13.0,
    ratePerSqmHighUsd: 22.0,
    coolingKwhPerSqmYear: 21.0,
    surfaceTempDropC: "14–18 °C Perimeter Envelope Drop",
    durabilityNote: "Breathable solar-reflective wall shield reducing indoor chiller strain",
    idealFor: "Temperature-controlled depots, pharma warehouses & west-facing facades",
    technicalHighlights: [
      "Limits conductive heat gain across exposed blockwork and insulated panels",
      "Lowers chiller peak afternoon cycling during June–September heatwaves",
      "Weather-resistant finish designed for coastal Gulf sand & humidity",
    ],
  },
  {
    id: "epoxy-flooring",
    name: "Matrix Industrial Epoxy & Polyurethane Flooring",
    shortName: "Flooring System",
    ratePerSqmLowUsd: 16.0,
    ratePerSqmHighUsd: 28.0,
    coolingKwhPerSqmYear: 0,
    surfaceTempDropC: "Heavy Forklift & Chemical Resistance",
    durabilityNote: "Dust-free seamless high-build industrial floor coating",
    idealFor: "Manufacturing lines, automotive bays, food logistics & loading zones",
    technicalHighlights: [
      "Withstands pallet jacks, heavy forklift traffic, and oil/chemical spills",
      "Hygienic seamless joint-free finish with safety bay zoning options",
      "Rapid cure scheduling planned around plant weekend shutdown windows",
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
    proofStat: "Up to 10-Yr Waterproofing Design",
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
    proofStat: "Complete Seam & Membrane Seal",
  },
  {
    id: "flir-before-after",
    title: "Live FLIR Thermal Audit Proof (63.0°C → 38.1°C)",
    client: "Commercial Facility Thermal Inspection",
    location: "UAE Peak Summer Diagnostics",
    system: "Matrix Cool Roof vs Uncoated Substrate",
    image: "/matrix/projects/warehouse-cool-roof.jpg",
    afterImage: "/matrix/projects/industrial-roof-seal.jpg",
    summary:
      "Actual infrared field measurements from matrixbldg.com showing uncoated roof surface hitting 63°C against cooled perimeter readings down to 38.1°C.",
    proofStat: "24.9 °C Measured Contrast",
  },
  {
    id: "spray-membrane-dome",
    title: "Heavy-Duty Commercial Roof Application",
    client: "Aviation, Customs & Expo Grade Spec",
    location: "Dubai, Sharjah & Dammam (KSA)",
    system: "Seamless Spray & Elastomeric Protection",
    image: "/matrix/projects/matrix-project-hero.jpg",
    summary:
      "Field engineers executing complex dome, AC plinth (FLIR 45.9°C), and industrial roof restoration across UAE & Saudi facilities.",
    proofStat: "Est. 2015 · 5 GCC Markets",
  },
];

export const VERIFIED_GOOGLE_REVIEWS = [
  {
    reviewer: "Commercial Warehouse Client",
    location: "Ajman Listing (4.6★ / 39 Reviews)",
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
    portal: "Jafza Registered Contractors & Industrial Warehouses",
    region: "Dubai, UAE",
    cadence: "Weekly Warehouse Watch",
    note: "Cold-chain, logistics & free-zone warehouses requiring cool-roof and metal seam restoration.",
  },
  {
    portal: "Dubai eSupply (Tejari — 40+ Dubai Govt Entities)",
    region: "Dubai, UAE",
    cadence: "Daily Tender Monitor",
    note: "Official Dubai Govt procurement for Dubai Municipality, RTA & Customs civil/waterproofing works.",
  },
  {
    portal: "Imdaad FM Vendor & Subcontractor Network",
    region: "UAE Wide",
    cadence: "Bi-Weekly FM Alignment",
    note: "Integrated Facilities Management subcontractor supply chain for recurring commercial upkeep.",
  },
  {
    portal: "Aldar Properties & Emaar Supplier Portals",
    region: "Abu Dhabi & Dubai",
    cadence: "Vendor Pre-Qualification",
    note: "Developer procurement portals covering commercial podiums, retail centers, and managed estates.",
  },
  {
    portal: "Modon Industrial Cities (SAP Ariba) — Dammam & KSA",
    region: "Dammam / KSA",
    cadence: "Industrial Factory Track",
    note: "Saudi Authority for Industrial Cities & Technology Zones covering manufacturing & logistics roofs.",
  },
  {
    portal: "Etimad.sa (Saudi Ministry of Finance Tenders)",
    region: "Saudi Arabia",
    cadence: "Public Tender Alerts",
    note: "Unified Saudi government civil protection, public facility insulation & waterproofing tenders.",
  },
];

export const RECOVERY_EMAIL_SEQUENCE = [
  {
    day: "Day 3",
    subject: "Quick technical note on your [Building Name] waterproofing estimate",
    preview:
      "Hi [Name], sharing a quick summary on surface preparation and heat reflectance so your operations team can compare options without pausing daily loading bays. Let us know if any drawings need updating.",
  },
  {
    day: "Day 7",
    subject: "Estimated cooling impact — [Area] m² Cool Roof / Metal Spec",
    preview:
      "Hi [Name], ahead of peak temperatures in [City], warehouses of similar roof footprint typically target strong roof temperature reduction once sealed. Happy to reserve a brief engineer walkdown this week.",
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
    a: "Yes. Exterior elastomeric and Cool Roof coatings are applied from the roof envelope above, keeping indoor racking, cooling, and operations running normally.",
  },
  {
    q: "Which GCC locations does Matrix cover?",
    a: "Matrix serves Dubai (HQ at Dar Al Wuhaidiya, Mamzar), Ajman (The Black Square), Abu Dhabi, Dammam (KSA), and Oman — routing every enquiry straight to the regional desk.",
  },
  {
    q: "Are calculator prices binding quotations?",
    a: "No — calculator figures here give facility teams an indicative budget band based on m² and coating system. Binding quotes are issued after on-site engineer inspection.",
  },
];

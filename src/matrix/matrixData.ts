// Verified facts & structured commercial scope for Matrix Building Waterproofing Fixing LLC

export const MATRIX_ASSETS = {
  logoBlack: "/matrix/logo-black.webp",
  logoWhite: "/matrix/logo-white.png",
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
  employeeRange: "11–50 specialists",
  contactName: "Majid Mohammed",
  contactTitle: "Business Development Manager",
  contactEmail: "majid@matrixbldg.com",
  contactMobile: "+971 50 443 1774",
  directorName: "Shiyad Rasheed",
  directorTitle: "Director",
  offices: ["Dubai", "Ajman", "Abu Dhabi", "Dammam", "Oman", "Trivandrum"],
  officeHours: "Mon–Fri 8:00 AM–5:00 PM · Sat 8:00 AM–2:00 PM GST",
  ajmanGbpRating: "4.6★ (39 Google Reviews — Ajman listing)",
  notableClients: [
    "Dubai Customs",
    "Abu Dhabi Airport Company",
    "Jotun",
    "Landmark Group",
    "Al Ghurair",
    "Ajman Free Zone",
    "ATTCO Cargo",
  ],
  erpSystem: "FirstBit ERP",
};

export const PROPOSAL_METADATA = [
  { label: "PREPARED FOR", value: "Matrix Building Waterproofing Fixing LLC" },
  { label: "REVIEWED WITH", value: "Majid Mohammed & Management Team" },
  { label: "WORKS ALONGSIDE", value: "FirstBit ERP + Your Upcoming Website" },
  { label: "GO-LIVE TARGET", value: "2–4 Weeks · Phased Staging Handover" },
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
      "On the current inspection page (/contact-free-roof-inspection/), visitors do not have a structured sizing form and mostly dial +971 50 443 1774 directly.",
    commercialImpact:
      "Estimators spend call time asking basic roof area and city questions instead of walking straight into qualified inspections.",
  },
  {
    index: "02",
    tag: "MOBILE SITE SPEED",
    headline: "Heavy Legacy Pages on Mobile",
    finding:
      "The current WordPress site loads heavy layout scripts and images (~553 KB markup) for facility engineers browsing on-site — which is why launching your prepared new website makes strong sense.",
    commercialImpact:
      "Our calculator and intake flow plug neatly into your upcoming website so mobile visitors convert smoothly without redesigning anything.",
  },
  {
    index: "03",
    tag: "QUOTATION & FIRSTBIT LOOP",
    headline: "Manual Chasing During Peak Season",
    finding:
      "FirstBit ERP already tracks projects and accounts well, yet pending quotations still depend on manual team follow-up during busy weather and project windows.",
    commercialImpact:
      "Sending clean enquiries straight into FirstBit — after checking existing clients like Jotun or Al Ghurair — lets polite email check-ins recover open quotes automatically.",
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
      "Gives facility managers an instant m² project range and annual cooling savings estimate, then captures building type, city, and preferred inspection slot in two quick steps.",
    deliverables: [
      "Cool Roof, Metal, Concrete, Thermal & Flooring estimator (m² / sq.ft, AED / USD)",
      "Annual cooling cost reduction estimate calibrated to UAE warehouse slabs",
      "Two-step inspection request capturing city, substrate, and urgency",
      "On-page technical Q&A guide trained solely on Matrix services",
    ],
    metricLabel: "Enquiry Details Captured",
    metricValue: "City, m², Substrate & Urgency",
    demoTabHint: "calculator",
  },
  {
    id: "firstbit-crm",
    number: "02",
    shortTitle: "FirstBit ERP & CRM Sync",
    title: "Clean Lead Delivery & Existing Client Protection",
    audienceNeed: "Works inside FirstBit via supported API, webhook, or scheduled import.",
    summary:
      "Every web, outreach, or phone enquiry is formatted, checked against existing Matrix accounts so strategic clients are never cold-pitched, and assigned to the right GCC office.",
    deliverables: [
      "Week 1 check of your active FirstBit fields and supported import/API connection",
      "Existing client protection (flags Dubai Customs, Jotun, Al Ghurair automatically)",
      "Territory routing across Dubai, Ajman, Abu Dhabi, Dammam, and Oman",
      "Clear source tracking so management sees what channels produce awarded jobs",
    ],
    metricLabel: "Pre-Sync Safeguards",
    metricValue: "Duplicate + Territory Check",
    demoTabHint: "crm",
  },
  {
    id: "quote-recovery",
    number: "03",
    shortTitle: "Pending Quote Recovery",
    title: "Automated Email Follow-Up for Open Proposals",
    audienceNeed: "Recovers quoted jobs even when sales teams are stretched thin.",
    summary:
      "For quotations waiting on client approval, polite branded emails check in at Day 3, Day 7, and Day 14 — pausing the moment the client replies.",
    deliverables: [
      "Three-step polite email sequence sharing warranty clarity and site revisit slots",
      "Weekly summary listing open high-m² quotations needing estimator attention",
      "Optional past-client periodic inspection reminders before rainy/peak summer months",
      "Runs cleanly via business email — avoiding messaging app bans",
    ],
    metricLabel: "Communication Channel",
    metricValue: "100% Branded Email",
    demoTabHint: "recovery",
  },
  {
    id: "voice-reception",
    number: "04",
    shortTitle: "Peak-Season Call Desk",
    title: "Busy & After-Hours Call Handling (2,000 Mins/Mo Capacity)",
    audienceNeed: "Stops live calls interrupting quotation work or client meetings.",
    summary:
      "When your primary lines are busy or after hours, a trained business voice desk answers politely, notes warehouse size and leak city, and emails an instant summary plus CRM log.",
    deliverables: [
      "Natural business English call flow capturing caller name, city, area, and urgency",
      "Instant summary email and CRM note sent straight to Dubai or Ajman estimators",
      "Forwards strictly on busy / missed rings — your main numbers stay unchanged",
      "Generous 2,000 managed minutes/month capacity on Full Ops (up to ~1,000 calls)",
    ],
    metricLabel: "Monthly Capacity",
    metricValue: "2,000 Managed Minutes",
    demoTabHint: "voice",
  },
  {
    id: "buyer-acquisition",
    number: "05",
    shortTitle: "GCC Buyer Outreach",
    title: "Targeted Warehouse & Industrial Decision-Maker Pipeline",
    audienceNeed: "Reaches logistics parks, cold storage, malls & FM heads across UAE/KSA.",
    summary:
      "Sends tailored B2B introductions on separate warmed domains while monitoring public procurement and free-zone tender channels like Jafza, Imdaad, and Dubai eSupply.",
    deliverables: [
      "Verified facility, operations, and procurement contacts (150–200 firms/month)",
      "Dedicated sending domains so @matrixbldg.com stays completely protected",
      "Structured tender & vendor registration tracking (Jafza, Imdaad, eSupply, Abu Dhabi)",
      "Only confirmed, qualified buyer replies are forwarded into FirstBit",
    ],
    metricLabel: "Target Regions",
    metricValue: "UAE, KSA & Oman Industrial",
    demoTabHint: "crm",
  },
  {
    id: "seo-reviews",
    number: "06",
    shortTitle: "Regional Search & Reviews",
    title: "Multi-City Google Search & Verified Review Loop",
    audienceNeed: "Supports your existing marketing team across every branch.",
    summary:
      "Extends Ajman's 4.6★ (39 reviews) trust into Dubai, Abu Dhabi, and Dammam via search visibility checklists and automatic post-handover Google review invites.",
    deliverables: [
      "Automated Google Business review email requests after project sign-off",
      "High-intent industrial keyword list shared with your marketing team",
      "Branch contact & footer accuracy check across UAE, Dammam & Oman pages",
      "Search and AI-answer visibility improvements without touching ad ownership",
    ],
    metricLabel: "GCC Hubs Covered",
    metricValue: "5 Regional Branches",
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
    module: "Cool-Roof Calculator, Enquiry Form & Technical Guide",
    standaloneUsd: 1350,
    bundledAllocationUsd: 750,
    whatItCovers:
      "Commercial m² surface & HVAC cooling savings calculator (AED/USD), two-step inspection request form, and on-page Q&A guide added cleanly onto your upcoming site.",
    whyThisPrice:
      "Custom calibrated to Matrix's 5 core systems; captures missing project briefs before visitors leave your site.",
    inPhaseOne: true,
  },
  {
    code: "M-02",
    module: "FirstBit ERP / CRM Lead Sync & Duplicate Client Shield",
    standaloneUsd: 1950,
    bundledAllocationUsd: 1100,
    whatItCovers:
      "Technical field check inside FirstBit, automated lead sync connector, duplicate protection for existing strategic clients, and branch routing across Dubai, Ajman, Abu Dhabi, Dammam & Oman.",
    whyThisPrice:
      "Saves estimators manual entry work and protects existing client relationships like Dubai Customs, Jotun, and Al Ghurair.",
    inPhaseOne: true,
  },
  {
    code: "M-03",
    module: "Automated Pending Quotation Email Recovery",
    standaloneUsd: 1050,
    bundledAllocationUsd: 550,
    whatItCovers:
      "Polite Day 3, Day 7, and Day 14 email check-ins for quoted jobs awaiting approval, plus a weekly high-value quote priority digest.",
    whyThisPrice:
      "Turns already-quoted opportunities into closed contracts without hiring additional follow-up staff.",
    inPhaseOne: true,
  },
  {
    code: "M-04",
    module: "GCC Commercial Buyer Outreach & Tender Tracking",
    standaloneUsd: 1450,
    bundledAllocationUsd: 800,
    whatItCovers:
      "Separate warmed sending domains, initial UAE/KSA warehouse decision-maker campaign, and setup of Imdaad / Jafza / eSupply tender watchlist.",
    whyThisPrice:
      "Builds steady industrial enquiry flow alongside your marketing team while shielding your primary domain.",
    inPhaseOne: false,
  },
  {
    code: "M-05",
    module: "Peak-Season Busy & Overflow Call Handling Desk",
    standaloneUsd: 1250,
    bundledAllocationUsd: 650,
    whatItCovers:
      "Overflow voice flow on busy/missed lines, warehouse size & leak qualification, instant email summary dispatch, and FirstBit note logging (subject to carrier forwarding check).",
    whyThisPrice:
      "Heavily discounted inside the full package so urgent commercial enquiries never go unanswered during meetings.",
    inPhaseOne: false,
  },
  {
    code: "M-06",
    module: "Regional GCC Search Checklist & Review Automation",
    standaloneUsd: 750,
    bundledAllocationUsd: 400,
    whatItCovers:
      "Post-project Google review email invitations, multi-city keyword pack for your marketing team, and branch listing alignment.",
    whyThisPrice:
      "Replicates Ajman's strong review reputation across Dubai, Abu Dhabi, and Dammam.",
    inPhaseOne: false,
  },
];

export const ENTRY_PACKAGES = [
  {
    id: "full-partner",
    name: "Full 6-Module Partner Package",
    badge: "BEST VALUE · Q1 LAUNCH RATE (-45%)",
    anchorUsd: 7800,
    priceUsd: 4250,
    splitNote: "$2,125 USD kickoff + $2,125 USD on staging approval",
    bonusNote: "Includes First 30 Days Operations & 2,000 Voice Mins FREE ($590 value)",
    highlights: [
      "All 6 modules (M-01 to M-06) built end-to-end",
      "Calculator + FirstBit Sync + Quote Recovery",
      "GCC Warehouse Outreach + Peak Call Desk + Review Loop",
      "Zero monthly fee during your first 30 live days",
    ],
  },
  {
    id: "phase-one",
    name: "Phase-1 Essential Plug-In",
    badge: "FAST LOW-RISK START",
    anchorUsd: 4350,
    priceUsd: 2400,
    splitNote: "$1,200 USD kickoff + $1,200 USD on staging approval",
    bonusNote: "Upgrade anytime to Voice & Outbound by paying only the package difference",
    highlights: [
      "Core 3 revenue modules (M-01, M-02, M-03)",
      "Cool-Roof Calculator & Two-Step Form on your new site",
      "FirstBit ERP / CRM Sync & Duplicate Client Guard",
      "Automated Day 3 / 7 / 14 Pending Quote Recovery",
    ],
  },
];

export const MONTHLY_PLANS = [
  {
    id: "core-ops",
    name: "Core CRM Sync, Recovery & Buyer Ops",
    monthlyUsd: 390,
    badge: "LEAN GROWTH PLAN",
    summary:
      "Keeps FirstBit lead routing running cleanly, runs Day 3/7/14 quote recovery, and adds 150–200 verified GCC facility contacts monthly.",
    breakdown: [
      {
        label: "FirstBit Integration Monitoring, Cloud Hosting & Support",
        cost: "$130",
        why: "Keeps enquiry forms, server uptime, and CRM lead sync dependable daily.",
      },
      {
        label: "GCC Facility Prospect Research & B2B Email Outreach",
        cost: "$160",
        why: "Researches 150–200 warehouse/industrial decision makers monthly and protects email delivery.",
      },
      {
        label: "Quote Recovery, Review Workflows & Monthly Summary",
        cost: "$100",
        why: "Runs stalled proposal follow-ups, review requests, and monthly optimization.",
      },
    ],
  },
  {
    id: "full-voice",
    name: "Full Growth + Peak Call Desk (2,000 Mins/Mo)",
    monthlyUsd: 590,
    badge: "COMPLETE COVERAGE · FIRST MONTH INCLUDED IN FULL BUILD",
    summary:
      "Everything in Core Growth PLUS 2,000 managed overflow call minutes/month (~1,000 calls) during busy hours and meetings.",
    breakdown: [
      {
        label: "All Core CRM Sync, Recovery & GCC Buyer Operations",
        cost: "$390",
        why: "Full lead capture, FirstBit sync, buyer outreach, and quote recovery.",
      },
      {
        label: "Peak Call Desk Orchestration + 2,000 Managed UAE Minutes/Mo",
        cost: "$200",
        why: "Covers ~1,000 two-minute overflow calls monthly with instant email + CRM logs (strict 2,000-min cap prevents surprise bills).",
      },
    ],
  },
];

export const FIRSTBIT_PIPELINE_STEPS = [
  {
    step: "01",
    title: "Enquiry Captured",
    detail: "Collects facility details from Calculator, Inspection Form, Outbound Reply, or Call Desk.",
  },
  {
    step: "02",
    title: "Project Specs Organized",
    detail: "Extracts building type, roof area (m²), service needed, city, and timeline cleanly.",
  },
  {
    step: "03",
    title: "Commercial Priority Check",
    detail: "Separates large warehouse, factory, and podium RFQs from small repair requests.",
  },
  {
    step: "04",
    title: "Existing Client Shield",
    detail: "Checks active accounts so strategic clients route cleanly without awkward duplicate entries.",
  },
  {
    step: "05",
    title: "Sync to FirstBit CRM / ERP",
    detail: "Delivers clean record via supported FirstBit API, webhook, or approved import format.",
  },
  {
    step: "06",
    title: "GCC Office Assignment",
    detail: "Notifies the exact regional desk across Dubai, Ajman, Abu Dhabi, Dammam, or Oman.",
  },
  {
    step: "07",
    title: "Pending Quote Check-Ins",
    detail: "Starts polite Day 3/7/14 follow-up emails until quote status moves forward.",
  },
];

export const TIMELINE_STEPS = [
  { step: "01", label: "SCOPE CONFIRMATION", timing: "Today", note: "Choose Full Suite or Phase-1" },
  { step: "02", label: "FIRSTBIT CHECK", timing: "Days 1–3", note: "Confirm CRM fields & kickoff" },
  { step: "03", label: "BUILD & CONNECT", timing: "Days 4–12", note: "Calculator, forms & workflows" },
  { step: "04", label: "STAGING SIGN-OFF", timing: "Week 2–3", note: "Live test & remaining milestone" },
  { step: "05", label: "GO-LIVE & RECOVERY", timing: "Week 3–4", note: "Active alongside new website" },
];

// Demo data & calculator calibration (Clearly marked Illustrative Estimate)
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
}

export const MATRIX_SERVICE_SPECS: MatrixServiceSpec[] = [
  {
    id: "cool-roof",
    name: "Matrix Cool Roof Heat-Reflective System",
    shortName: "Cool Roof",
    ratePerSqmLowUsd: 9.5,
    ratePerSqmHighUsd: 15.0,
    coolingKwhPerSqmYear: 18.5,
    surfaceTempDropC: "12–16 °C Peak Roof Reduction",
    durabilityNote: "High solar reflectance coat engineered for GCC summers",
    idealFor: "Logistics warehouses, cold storage & factories lowering AC load",
  },
  {
    id: "metal-roof",
    name: "Industrial Metal Roof Waterproofing & Seam Lock",
    shortName: "Metal Roof",
    ratePerSqmLowUsd: 11.0,
    ratePerSqmHighUsd: 18.0,
    coolingKwhPerSqmYear: 14.2,
    surfaceTempDropC: "9–13 °C Thermal Shift",
    durabilityNote: "Elastomeric seam sealing & corrosion shield (10-yr service design)",
    idealFor: "Steel sheds, free-zone depots, hangars & leak-prone seams",
  },
  {
    id: "concrete-roof",
    name: "Concrete Terrace & Podium Waterproofing",
    shortName: "Concrete Roof",
    ratePerSqmLowUsd: 12.5,
    ratePerSqmHighUsd: 21.0,
    coolingKwhPerSqmYear: 10.5,
    surfaceTempDropC: "7–10 °C Slab Load Drop",
    durabilityNote: "Seamless membrane over RCC slabs & parapet joints",
    idealFor: "Commercial towers, malls, staff quarters & podium decks",
  },
  {
    id: "heat-insulation",
    name: "Exterior Wall & Envelope Thermal Insulation",
    shortName: "Heat Insulation",
    ratePerSqmLowUsd: 13.0,
    ratePerSqmHighUsd: 22.0,
    coolingKwhPerSqmYear: 21.0,
    surfaceTempDropC: "14–18 °C Wall Heat Drop",
    durabilityNote: "Protective heat barrier cutting chiller & AC run hours",
    idealFor: "Cold-chain depots, pharma facilities & exposed perimeter walls",
  },
  {
    id: "epoxy-flooring",
    name: "Industrial Epoxy & Polyurethane Flooring",
    shortName: "Flooring System",
    ratePerSqmLowUsd: 16.0,
    ratePerSqmHighUsd: 28.0,
    coolingKwhPerSqmYear: 0,
    surfaceTempDropC: "Forklift & Chemical Grade",
    durabilityNote: "Heavy-duty seamless floor system for industrial operations",
    idealFor: "Manufacturing lines, loading bays, workshops & storage floors",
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
    facilityType: "Distribution & Logistics Hub",
  },
  {
    id: "jafza",
    label: "Jafza Cold Storage Facility",
    city: "Dubai (Jafza)",
    areaSqm: 8200,
    serviceId: "cool-roof",
    urgency: "HVAC Load & UV Membrane Upgrade",
    facilityType: "Cold-Chain Industrial Warehouse",
  },
  {
    id: "abu-dhabi",
    label: "Abu Dhabi Commercial Podium",
    city: "Abu Dhabi (Mussafah)",
    areaSqm: 3100,
    serviceId: "concrete-roof",
    urgency: "Active Expansion Joint & Terrace Leak",
    facilityType: "Commercial Mixed-Use Facility",
  },
  {
    id: "dammam",
    label: "Dammam Industrial Plant",
    city: "Dammam (KSA)",
    areaSqm: 6400,
    serviceId: "epoxy-flooring",
    urgency: "Shut-Down Epoxy Resurfacing Window",
    facilityType: "Manufacturing & Assembly Plant",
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
    cadence: "Weekly Facility & Renewal Match",
    note: "Verified opportunity channel — cold-chain, logistics & free-zone sheds needing cool-roof upgrades.",
  },
  {
    portal: "Imdaad Vendor & FM Subcontractor Directory",
    region: "Dubai & UAE",
    cadence: "Bi-Weekly Alignment Track",
    note: "Facilities management subcontractor registration & recurring roof rectification scope.",
  },
  {
    portal: "Dubai eSupply (Tejari) & Abu Dhabi Govt Procurement",
    region: "Dubai & Abu Dhabi",
    cadence: "Daily Tender Alerts",
    note: "Public building waterproofing, thermal insulation & warehouse maintenance tenders.",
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
      "Hi [Name], ahead of peak temperatures in [City], warehouses of similar roof footprint typically target 12–16 °C surface drop once sealed. Happy to reserve a brief engineer walkdown this week.",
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
    a: "Matrix serves Dubai (HQ at Dar Al Wuhaidiya, Mamzar), Ajman, Abu Dhabi, Dammam (KSA), and Oman — routing every enquiry straight to the regional desk.",
  },
  {
    q: "Are calculator prices binding quotations?",
    a: "No — calculator figures here give facility teams an indicative budget band based on m² and coating system. Binding quotes are issued after on-site engineer inspection.",
  },
];

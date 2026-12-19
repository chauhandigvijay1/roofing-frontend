import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  Calculator,
  Check,
  CheckCircle2,
  Clock,
  Code2,
  Database,
  FileDown,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  PhoneCall,
  Printer,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Star,
  UserCheck,
  X,
} from "lucide-react";
import "./matrix.css";
import { MatrixBrandMark } from "./MatrixBrandMark";
import {
  ASSISTANT_FAQ_CHIPS,
  DEMO_PRESETS,
  EXISTING_CLIENT_TEST_LIST,
  FIRSTBIT_PIPELINE_STEPS,
  GCC_OPPORTUNITY_SOURCES,
  MATRIX_ASSETS,
  MATRIX_COMPANY,
  MATRIX_SERVICE_SPECS,
  PORTFOLIO_SHOWCASE,
  RECOVERY_EMAIL_SEQUENCE,
  VERIFIED_GOOGLE_REVIEWS,
  VOICE_CALL_SCENARIOS,
} from "./matrixData";

type DemoTab = "calculator" | "crm" | "voice" | "recovery";
type UnitSystem = "SQM" | "SQFT";
type Currency = "AED" | "USD";

const USD_TO_AED = 3.6725;
const SQM_TO_SQFT = 10.7639;
const AED_PER_KWH = 0.38;

const GCC_CITIES = [
  { city: "Dubai (Al Quoz / Jafza / DIP)", branch: "Dubai HQ — Dar Al Wuhaidiya" },
  { city: "Ajman (The Black Square / Free Zone)", branch: "Ajman Commercial Desk" },
  { city: "Abu Dhabi (Mussafah / KIZAD)", branch: "Abu Dhabi Territory Team" },
  { city: "Dammam (Eastern Province, KSA)", branch: "Dammam Industrial Operations" },
  { city: "Muscat / Sohar (Oman)", branch: "Oman Regional Partner Desk" },
];

function formatCurrency(usd: number, currency: Currency): string {
  const val = currency === "AED" ? Math.round(usd * USD_TO_AED) : Math.round(usd);
  return currency === "AED" ? `${val.toLocaleString("en-US")} AED` : `$${val.toLocaleString("en-US")} USD`;
}

function getValidTab(param: string | null): DemoTab {
  if (param === "crm" || param === "voice" || param === "recovery" || param === "calculator") {
    return param;
  }
  return "calculator";
}

export default function MatrixDemo() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState<DemoTab>(() => getValidTab(searchParams.get("tab")));

  const [areaSqm, setAreaSqm] = useState<number>(4500);
  const [unit, setUnit] = useState<UnitSystem>("SQM");
  const [currency, setCurrency] = useState<Currency>("AED");
  const [serviceId, setServiceId] = useState<string>("cool-roof");
  const [selectedCityIdx, setSelectedCityIdx] = useState<number>(0);
  const [urgency, setUrgency] = useState<string>("Pre-Summer Thermal & Seam Lock");

  const [intakeStep, setIntakeStep] = useState<1 | 2>(1);
  const [contactName, setContactName] = useState<string>("Tariq Al Mansoori");
  const [companyName, setCompanyName] = useState<string>("Emirates Cold Chain Warehousing LLC");
  const [contactEmail, setContactEmail] = useState<string>("facilities@emiratescold.example");
  const [preferredSlot, setPreferredSlot] = useState<string>("Tomorrow · 10:00 AM GST");
  const [intakeSubmitted, setIntakeSubmitted] = useState<boolean>(false);

  const [selectedTestClientIdx, setSelectedTestClientIdx] = useState<number>(0);
  const [payloadViewMode, setPayloadViewMode] = useState<"executive" | "json">("executive");
  const [selectedVoiceIdx, setSelectedVoiceIdx] = useState<number>(0);
  const [selectedRecoveryIdx, setSelectedRecoveryIdx] = useState<number>(0);
  const [activePortfolioThermalAfter, setActivePortfolioThermalAfter] = useState<boolean>(true);

  const [assistantOpen, setAssistantOpen] = useState<boolean>(false);
  const [quoteModalOpen, setQuoteModalOpen] = useState<boolean>(false);
  const [chatInput, setChatInput] = useState<string>("");
  const [chatMessages, setChatMessages] = useState<Array<{ role: "bot" | "user"; text: string }>>([
    {
      role: "bot",
      text: "Hello — ask about Cool Roof heat savings, Metal or Concrete waterproofing, GCC coverage, or FirstBit lead sync.",
    },
  ]);

  useEffect(() => {
    const prev = document.title;
    document.title = "Matrix Building Waterproofing — Commercial Services & FirstBit Demo";
    return () => {
      document.title = prev;
    };
  }, []);

  useEffect(() => {
    const param = searchParams.get("tab");
    if (param) {
      setActiveTab(getValidTab(param));
    }
  }, [searchParams]);

  const switchTab = (tab: DemoTab) => {
    setActiveTab(tab);
    setSearchParams({ tab }, { replace: true });
  };

  const selectedService = useMemo(
    () => MATRIX_SERVICE_SPECS.find((s) => s.id === serviceId) ?? MATRIX_SERVICE_SPECS[0],
    [serviceId],
  );
  const selectedBranch = GCC_CITIES[selectedCityIdx] ?? GCC_CITIES[0];

  const estimateMetrics = useMemo(() => {
    const lowUsd = areaSqm * selectedService.ratePerSqmLowUsd;
    const highUsd = areaSqm * selectedService.ratePerSqmHighUsd;
    const annualKwh = Math.round(areaSqm * selectedService.coolingKwhPerSqmYear);
    const annualSavingsAed = Math.round(annualKwh * AED_PER_KWH);
    const annualSavingsUsd = Math.round(annualSavingsAed / USD_TO_AED);
    return {
      lowUsd,
      highUsd,
      annualKwh,
      annualSavingsAed,
      annualSavingsUsd,
    };
  }, [areaSqm, selectedService]);

  const applyPreset = (presetId: string) => {
    const preset = DEMO_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setAreaSqm(preset.areaSqm);
    setServiceId(preset.serviceId);
    setUrgency(preset.urgency);
    setCompanyName(preset.label);
    const branchMatch = GCC_CITIES.findIndex((c) =>
      c.city.toLowerCase().includes(preset.city.split(" ")[0].toLowerCase()),
    );
    if (branchMatch >= 0) setSelectedCityIdx(branchMatch);
  };

  const handleSubmitIntake = (e: FormEvent) => {
    e.preventDefault();
    setIntakeSubmitted(true);
    setSelectedTestClientIdx(0);
    setActiveTab("crm");
    setSearchParams({ tab: "crm" }, { replace: true });
  };

  const activeAccountCheck = useMemo(
    () =>
      selectedTestClientIdx === 0 && intakeSubmitted
        ? {
            company: companyName || "Custom Facility Prospect LLC",
            status: "NEW PROSPECT",
            accountOwner: `New Enquiry — Assign to ${selectedBranch.branch}`,
            isExisting: false,
          }
        : EXISTING_CLIENT_TEST_LIST[selectedTestClientIdx],
    [companyName, intakeSubmitted, selectedBranch.branch, selectedTestClientIdx],
  );

  const simulatedFirstBitPayload = useMemo(
    () => ({
      source_channel: "Matrix_Web_Calculator",
      captured_at_utc: "2026-12-19T08:15:00Z",
      duplicate_check: {
        status: activeAccountCheck.isExisting ? "MATCH_EXISTING_ACCOUNT" : "CLEAR_NEW_PROSPECT",
        action: activeAccountCheck.isExisting
          ? "APPEND_NOTE_TO_EXISTING_ACCOUNT"
          : "CREATE_FIRSTBIT_OPPORTUNITY",
        routed_desk: activeAccountCheck.accountOwner,
      },
      account: {
        company_name: activeAccountCheck.company,
        contact_person: contactName,
        contact_email: contactEmail,
        territory: selectedBranch.city,
        assigned_branch: selectedBranch.branch,
      },
      project_scope: {
        system_spec: selectedService.name,
        surface_area_sqm: areaSqm,
        indicative_range_aed: `${Math.round(estimateMetrics.lowUsd * USD_TO_AED).toLocaleString()} - ${Math.round(
          estimateMetrics.highUsd * USD_TO_AED,
        ).toLocaleString()} AED`,
        estimated_hvac_reduction_kwh_yr: estimateMetrics.annualKwh,
        urgency,
        inspection_preference: preferredSlot,
      },
    }),
    [activeAccountCheck, areaSqm, contactEmail, contactName, estimateMetrics, preferredSlot, selectedBranch, selectedService, urgency],
  );

  const handleAssistantAsk = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed) return;
    const matched = ASSISTANT_FAQ_CHIPS.find(
      (chip) => chip.q.toLowerCase() === trimmed.toLowerCase(),
    );

    let reply =
      "Matrix's Dubai, Ajman, Abu Dhabi, Dammam & Oman engineers issue final commercial quotes after an on-site moisture and roof check. Use the estimator above for an indicative planning band.";

    if (trimmed.toLowerCase().includes("firstbit") || trimmed.toLowerCase().includes("crm")) {
      reply = ASSISTANT_FAQ_CHIPS[0].a;
    } else if (trimmed.toLowerCase().includes("shut") || trimmed.toLowerCase().includes("cool")) {
      reply = ASSISTANT_FAQ_CHIPS[1].a;
    } else if (
      trimmed.toLowerCase().includes("gcc") ||
      trimmed.toLowerCase().includes("location") ||
      trimmed.toLowerCase().includes("dubai") ||
      trimmed.toLowerCase().includes("dammam")
    ) {
      reply = ASSISTANT_FAQ_CHIPS[2].a;
    } else if (matched) {
      reply = matched.a;
    }

    setChatMessages((prev) => [...prev, { role: "user", text: trimmed }, { role: "bot", text: reply }]);
    setChatInput("");
  };

  const displayArea =
    unit === "SQM"
      ? `${areaSqm.toLocaleString("en-US")} m²`
      : `${Math.round(areaSqm * SQM_TO_SQFT).toLocaleString("en-US")} sq.ft`;

  const currentVoice = VOICE_CALL_SCENARIOS[selectedVoiceIdx];
  const currentRecovery = RECOVERY_EMAIL_SEQUENCE[selectedRecoveryIdx];

  return (
    <div
      className={`matrix-root min-h-screen bg-[#F5F7F9] text-[#191F1E] ${
        quoteModalOpen ? "matrix-quote-print-active" : ""
      }`}
    >
      {/* Authentic Corporate Contact Strip (Clean Regional Utility Bar) */}
      <div className="bg-[#023A51] text-white px-4 py-2 text-xs matrix-hide-when-quote-prints">
        <div className="max-w-[1160px] mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[#D1E9F2]">
            <span>Est. {MATRIX_COMPANY.established} · Dubai, Ajman, Abu Dhabi, Dammam &amp; Oman</span>
            <span className="hidden md:inline">{MATRIX_COMPANY.publicPhones.join(" · ")}</span>
            <span className="hidden lg:inline">{MATRIX_COMPANY.officeHours}</span>
          </div>
          <Link
            to="/matrix/proposal"
            className="text-[#9EE0FF] hover:text-white underline underline-offset-4 font-semibold inline-flex items-center gap-1"
          >
            ← View Growth Proposal
          </Link>
        </div>
      </div>

      {/* Corporate Matrix Navigation Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#E1E7EC] matrix-hide-when-quote-prints">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <MatrixBrandMark variant="dark-text" />
            <span className="hidden lg:inline-block h-4 w-px bg-[#D7E0E6]" />
            <span className="hidden lg:inline-block text-xs font-medium text-[#526269]">
              Building Waterproofing, Cool Roof &amp; Industrial Flooring
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden sm:inline-flex rounded border border-[#D4DFE5] bg-[#F7FAFC] p-0.5 text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => setCurrency("AED")}
                className={`px-2.5 py-1 rounded-sm ${
                  currency === "AED" ? "bg-[#023A51] text-white" : "text-[#4D5E65]"
                }`}
              >
                AED
              </button>
              <button
                type="button"
                onClick={() => setCurrency("USD")}
                className={`px-2.5 py-1 rounded-sm ${
                  currency === "USD" ? "bg-[#023A51] text-white" : "text-[#4D5E65]"
                }`}
              >
                USD
              </button>
            </div>

            <Link
              to="/matrix/proposal#investment"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-[#009ddf] text-white text-xs font-semibold hover:bg-[#0287C0] transition-colors"
            >
              Proposal &amp; Pricing
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="bg-[#FAFBFD] border-t border-[#E8EDF1]">
          <div className="max-w-[1160px] mx-auto px-5 sm:px-8 flex items-center gap-1 overflow-x-auto py-2">
            {[
              { id: "calculator", label: "Services, Portfolio & Estimator", icon: Calculator },
              { id: "crm", label: "FirstBit CRM Sync", icon: Database },
              { id: "voice", label: "Peak-Season Call Desk", icon: PhoneCall },
              { id: "recovery", label: "Quote Recovery & Tenders", icon: Mail },
            ].map((t) => {
              const Icon = t.icon;
              const isActive = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => switchTab(t.id as DemoTab)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded text-xs font-semibold whitespace-nowrap transition-colors ${
                    isActive
                      ? "bg-[#023A51] text-white shadow-xs"
                      : "text-[#4A5A60] hover:bg-[#EDF2F5] hover:text-[#023A51]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="max-w-[1160px] mx-auto px-5 sm:px-8 py-8 sm:py-10 pb-24 matrix-hide-when-quote-prints">
        <AnimatePresence mode="wait">
          {/* TAB 1: WEBSITE, LEADERSHIP, SERVICES, PORTFOLIO & ESTIMATOR */}
          {activeTab === "calculator" && (
            <motion.div
              key="calculator"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-8"
            >
              {/* Clean Corporate Matrix Hero */}
              <div className="rounded-xl overflow-hidden border border-[#CFDCE2] bg-[#023A51] text-white grid lg:grid-cols-12">
                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#9EE0FF]">
                      <span>Established {MATRIX_COMPANY.established} · UAE, KSA &amp; Oman</span>
                      <span className="inline-flex items-center gap-1 text-[#9BE2C7]">
                        <Star className="w-3.5 h-3.5 fill-current" /> {MATRIX_COMPANY.ajmanGbpRating}
                      </span>
                    </div>
                    <h1 className="matrix-serif text-3xl sm:text-5xl font-semibold mt-3 leading-[1.08]">
                      Commercial Roof Waterproofing, Cool Roof &amp; Industrial Flooring.
                    </h1>
                    <p className="mt-3 text-sm text-[#D5E9F1] leading-relaxed max-w-xl">
                      Protecting logistics parks, airport hangars, and factories since 2015 — up
                      to 10-year service durability with exterior Cool Roof systems applied without
                      shutting down facility operations.
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/15 grid sm:grid-cols-2 gap-4 text-xs">
                    <div className="flex items-start gap-2.5">
                      <UserCheck className="w-4 h-4 text-[#9BE2C7] shrink-0 mt-0.5" />
                      <div>
                        <div className="text-[11px] font-semibold text-[#9CC6D6] uppercase">
                          Leadership &amp; Business Desk
                        </div>
                        <div className="font-semibold text-white mt-0.5">
                          {MATRIX_COMPANY.directorName} ({MATRIX_COMPANY.directorTitle}) ·{" "}
                          {MATRIX_COMPANY.contactName} (BDM)
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Award className="w-4 h-4 text-[#9EE0FF] shrink-0 mt-0.5" />
                      <div>
                        <div className="text-[11px] font-semibold text-[#9CC6D6] uppercase">
                          Featured Clients
                        </div>
                        <div className="text-[#E6F4F9] mt-0.5">
                          Dubai Customs · Abu Dhabi Airport · Jotun · Al Ghurair · Expo Centre
                          Sharjah · Bishah Steel KSA
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 relative min-h-[240px]">
                  <img
                    src={MATRIX_ASSETS.heroImg}
                    alt="Matrix Building Waterproofing field application in the UAE"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Sample Facility Presets */}
              <div className="bg-white rounded-lg border border-[#DCE5EA] p-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-[#009ddf]">
                    Quick Facility Examples
                  </div>
                  <p className="text-xs text-[#54646A]">
                    Select a commercial building profile to test indicative pricing &amp; FirstBit routing.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {DEMO_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => applyPreset(preset.id)}
                      className="px-3 py-1.5 rounded border border-[#D4E1E8] bg-[#F6FAFC] hover:border-[#009ddf] text-xs font-medium text-[#023A51] transition-colors"
                    >
                      {preset.label} ({preset.areaSqm.toLocaleString()} m²)
                    </button>
                  ))}
                </div>
              </div>

              {/* Interactive Calculator + Two-Step Survey Request */}
              <div className="grid lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-7 bg-white rounded-lg border border-[#DCE5EA] p-6 sm:p-7 space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#ECF1F4]">
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-[#4AA485] font-semibold">
                        Indicative Budget &amp; Energy Tool
                      </span>
                      <h2 className="matrix-serif text-3xl font-semibold text-[#023A51] mt-1">
                        Commercial Surface &amp; Cooling Estimator
                      </h2>
                    </div>
                    <div className="inline-flex rounded border border-[#D4DFE5] p-0.5 text-[11px] font-semibold">
                      <button
                        type="button"
                        onClick={() => setUnit("SQM")}
                        className={`px-2.5 py-1 rounded-sm ${
                          unit === "SQM" ? "bg-[#023A51] text-white" : "text-[#4D5E65]"
                        }`}
                      >
                        m²
                      </button>
                      <button
                        type="button"
                        onClick={() => setUnit("SQFT")}
                        className={`px-2.5 py-1 rounded-sm ${
                          unit === "SQFT" ? "bg-[#023A51] text-white" : "text-[#4D5E65]"
                        }`}
                      >
                        sq.ft
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#54646A] mb-2">
                      1. Select Matrix System
                    </label>
                    <div className="grid sm:grid-cols-2 gap-2.5">
                      {MATRIX_SERVICE_SPECS.map((spec) => {
                        const selected = spec.id === serviceId;
                        return (
                          <button
                            key={spec.id}
                            type="button"
                            onClick={() => setServiceId(spec.id)}
                            className={`text-left rounded-md border p-3.5 transition-all ${
                              selected
                                ? "border-[#009ddf] bg-[#F2FAFE] ring-1 ring-[#009ddf]"
                                : "border-[#E1E8EC] bg-white hover:border-[#A9C8D6]"
                            }`}
                          >
                            <div className="text-xs font-semibold text-[#023A51]">{spec.name}</div>
                            <div className="text-[11px] text-[#59686E] mt-1">{spec.idealFor}</div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <label htmlFor="area-range" className="text-xs font-semibold text-[#54646A]">
                        2. Roof or Floor Size ({displayArea})
                      </label>
                      <span className="text-xs font-semibold text-[#023A51]">
                        {areaSqm.toLocaleString()} m² /{" "}
                        {Math.round(areaSqm * SQM_TO_SQFT).toLocaleString()} sq.ft
                      </span>
                    </div>
                    <input
                      id="area-range"
                      type="range"
                      min={500}
                      max={20000}
                      step={100}
                      value={areaSqm}
                      onChange={(e) => setAreaSqm(Number(e.target.value))}
                      className="w-full accent-[#009ddf] cursor-pointer"
                    />
                    <div className="flex justify-between text-[11px] text-[#7C8C92] mt-1">
                      <span>500 m²</span>
                      <span>5,000 m²</span>
                      <span>20,000 m²</span>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="gcc-city"
                        className="block text-xs font-semibold text-[#54646A] mb-1.5"
                      >
                        3. City / Territory
                      </label>
                      <select
                        id="gcc-city"
                        value={selectedCityIdx}
                        onChange={(e) => setSelectedCityIdx(Number(e.target.value))}
                        className="w-full rounded border border-[#CFDCE2] bg-white px-3 py-2 text-xs font-medium text-[#191F1E]"
                      >
                        {GCC_CITIES.map((item, idx) => (
                          <option key={item.city} value={idx}>
                            {item.city}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="scope-urgency"
                        className="block text-xs font-semibold text-[#54646A] mb-1.5"
                      >
                        4. Project Requirement
                      </label>
                      <select
                        id="scope-urgency"
                        value={urgency}
                        onChange={(e) => setUrgency(e.target.value)}
                        className="w-full rounded border border-[#CFDCE2] bg-white px-3 py-2 text-xs font-medium text-[#191F1E]"
                      >
                        <option>Active Roof Leak / Rain Urgent</option>
                        <option>Pre-Summer Thermal &amp; Seam Lock</option>
                        <option>Annual Maintenance Budget</option>
                        <option>Subcontractor Pricing Request</option>
                      </select>
                    </div>
                  </div>

                  <div className="rounded-lg bg-[#023A51] text-white p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/15">
                      <span className="text-[11px] font-semibold tracking-wider uppercase text-[#7DD3FC]">
                        Indicative Budget Band · Confirmed After Site Inspection
                      </span>
                      <span className="text-[11px] px-2 py-0.5 rounded bg-white/10">
                        {selectedBranch.branch}
                      </span>
                    </div>

                    <div className="grid sm:grid-cols-3 gap-4 mt-4">
                      <div>
                        <div className="text-[11px] text-[#B8D7E4]">Indicative Project Range</div>
                        <div className="matrix-serif text-2xl font-semibold mt-0.5">
                          {formatCurrency(estimateMetrics.lowUsd, currency)}
                        </div>
                        <div className="text-[11px] text-[#9AC2D3]">
                          to {formatCurrency(estimateMetrics.highUsd, currency)}
                        </div>
                      </div>

                      <div>
                        <div className="text-[11px] text-[#B8D7E4]">Performance Basis</div>
                        <div className="text-sm font-semibold text-[#8CE6C4] mt-1">
                          {selectedService.surfaceTempDropC}
                        </div>
                        <div className="text-[11px] text-[#B8D7E4] mt-0.5">
                          {selectedService.durabilityNote}
                        </div>
                      </div>

                      <div>
                        <div className="text-[11px] text-[#B8D7E4]">
                          {selectedService.coolingKwhPerSqmYear > 0
                            ? "Est. Yearly Cooling Relief"
                            : "Operational Advantage"}
                        </div>
                        <div className="matrix-serif text-2xl font-semibold text-[#8CE6C4] mt-0.5">
                          {selectedService.coolingKwhPerSqmYear > 0
                            ? currency === "AED"
                              ? `~${estimateMetrics.annualSavingsAed.toLocaleString()} AED/yr`
                              : `~$${estimateMetrics.annualSavingsUsd.toLocaleString()} USD/yr`
                            : "Heavy Abrasion Coat"}
                        </div>
                        <div className="text-[11px] text-[#9AC2D3]">
                          {selectedService.coolingKwhPerSqmYear > 0
                            ? `~${estimateMetrics.annualKwh.toLocaleString()} kWh/yr est.`
                            : "Rapid turnaround"}
                        </div>
                      </div>
                    </div>
                    <div className="mt-5 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-[11px] text-[#C2DCE7]">
                        Buyers can immediately save a branded summary sheet for management review
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuoteModalOpen(true)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-[#4AA485] text-white text-xs font-semibold hover:bg-[#3F9174] transition-colors shadow-xs"
                      >
                        <FileDown className="w-3.5 h-3.5" />
                        Download Instant Quote Brief PDF
                      </button>
                    </div>
                  </div>
                </div>

                {/* Live Two-Step Inspection Request */}
                <div className="lg:col-span-5 bg-white rounded-lg border border-[#DCE5EA] p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#ECF1F4]">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#009ddf]">
                      Site Inspection Request
                    </span>
                    <span className="text-xs font-medium text-[#6B7B82]">
                      Step {intakeStep} of 2
                    </span>
                  </div>

                  <h3 className="matrix-serif text-2xl font-semibold text-[#023A51] mt-4">
                    Book Site Survey &amp; Send to FirstBit
                  </h3>
                  <p className="text-xs text-[#54646A] mt-1">
                    Gathers complete project details cleanly before notifying the local branch
                    estimator.
                  </p>

                  <form onSubmit={handleSubmitIntake} className="mt-5 space-y-4">
                    {intakeStep === 1 ? (
                      <>
                        <div className="rounded bg-[#F6FAFC] border border-[#E1EBF0] p-3.5 text-xs space-y-1.5">
                          <div className="flex justify-between">
                            <span className="text-[#5C6E75]">System:</span>
                            <span className="font-semibold text-[#023A51]">
                              {selectedService.shortName}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-[#5C6E75]">Area:</span>
                            <span className="font-semibold text-[#023A51]">{displayArea}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-[#5C6E75]">Location:</span>
                            <span className="font-semibold text-[#023A51]">{selectedBranch.city}</span>
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="demo-company"
                            className="block text-xs font-semibold text-[#2B3B41] mb-1"
                          >
                            Facility / Company Name
                          </label>
                          <input
                            id="demo-company"
                            type="text"
                            required
                            value={companyName}
                            onChange={(e) => setCompanyName(e.target.value)}
                            className="w-full rounded border border-[#CFDCE2] px-3 py-2 text-sm text-[#191F1E]"
                          />
                        </div>

                        <button
                          type="button"
                          onClick={() => setIntakeStep(2)}
                          className="w-full py-2.5 px-4 rounded bg-[#023A51] text-white text-sm font-semibold hover:bg-[#01293B] transition-colors inline-flex items-center justify-center gap-2"
                        >
                          Next: Preferred Survey Time
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </>
                    ) : (
                      <>
                        <div>
                          <label
                            htmlFor="demo-name"
                            className="block text-xs font-semibold text-[#2B3B41] mb-1"
                          >
                            Contact Person Name
                          </label>
                          <input
                            id="demo-name"
                            type="text"
                            required
                            value={contactName}
                            onChange={(e) => setContactName(e.target.value)}
                            className="w-full rounded border border-[#CFDCE2] px-3 py-2 text-sm text-[#191F1E]"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="demo-email"
                            className="block text-xs font-semibold text-[#2B3B41] mb-1"
                          >
                            Business Email
                          </label>
                          <input
                            id="demo-email"
                            type="email"
                            required
                            value={contactEmail}
                            onChange={(e) => setContactEmail(e.target.value)}
                            className="w-full rounded border border-[#CFDCE2] px-3 py-2 text-sm text-[#191F1E]"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="demo-slot"
                            className="block text-xs font-semibold text-[#2B3B41] mb-1"
                          >
                            Preferred Site Visit Window
                          </label>
                          <select
                            id="demo-slot"
                            value={preferredSlot}
                            onChange={(e) => setPreferredSlot(e.target.value)}
                            className="w-full rounded border border-[#CFDCE2] px-3 py-2 text-sm text-[#191F1E]"
                          >
                            <option>Tomorrow · 10:00 AM GST</option>
                            <option>Tomorrow · 2:30 PM GST</option>
                            <option>Sunday / Monday · Morning Walkdown</option>
                            <option>Send Summary Sheet by Email First</option>
                          </select>
                        </div>

                        <div className="flex gap-2.5 pt-1">
                          <button
                            type="button"
                            onClick={() => setIntakeStep(1)}
                            className="px-3.5 py-2.5 rounded border border-[#CFDCE2] text-xs font-semibold text-[#4B5C63]"
                          >
                            Back
                          </button>
                          <button
                            type="submit"
                            className="flex-1 py-2.5 px-4 rounded bg-[#4AA485] text-white text-sm font-semibold hover:bg-[#3E8E72] transition-colors inline-flex items-center justify-center gap-2"
                          >
                            Preview Lead in FirstBit
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </>
                    )}
                  </form>
                </div>
              </div>

              {/* Matrix All 5 Service Divisions */}
              <div className="bg-white rounded-xl border border-[#DCE5EA] p-6 sm:p-8">
                <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-[#ECF1F4]">
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-[#009ddf] font-semibold">
                      Matrix Waterproofing &amp; Coating Systems
                    </div>
                    <h2 className="matrix-serif text-3xl font-semibold text-[#023A51] mt-1">
                      Five Core Commercial Divisions
                    </h2>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
                  {MATRIX_SERVICE_SPECS.map((spec) => {
                    const active = spec.id === serviceId;
                    return (
                      <div
                        key={spec.id}
                        className={`rounded-lg border p-5 flex flex-col justify-between transition-all ${
                          active
                            ? "border-[#009ddf] bg-[#F4FAFD]"
                            : "border-[#E3ECEF] bg-[#FAFBFD]"
                        }`}
                      >
                        <div>
                          <div className="text-[11px] uppercase tracking-wider text-[#4AA485] font-semibold">
                            {spec.shortName}
                          </div>
                          <h3 className="matrix-serif text-2xl font-semibold text-[#023A51] mt-2">
                            {spec.name}
                          </h3>
                          <p className="text-xs text-[#4C5C62] mt-2 leading-relaxed">
                            {spec.durabilityNote}
                          </p>
                          <ul className="mt-3 space-y-1.5 text-xs text-[#2B3B41]">
                            {spec.technicalHighlights.map((pt) => (
                              <li key={pt} className="flex items-start gap-2">
                                <Check className="w-3.5 h-3.5 text-[#4AA485] shrink-0 mt-0.5" />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <button
                          type="button"
                          onClick={() => setServiceId(spec.id)}
                          className={`mt-5 w-full py-2 px-3 rounded text-xs font-semibold border transition-colors ${
                            active
                              ? "bg-[#023A51] text-white border-[#023A51]"
                              : "bg-white text-[#023A51] border-[#CBD9DF] hover:border-[#023A51]"
                          }`}
                        >
                          {active ? "Loaded in Estimator ✓" : `Estimate ${spec.shortName}`}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Real Portfolio Photos & Verified Client Reviews */}
              <div className="bg-white rounded-xl border border-[#DCE5EA] p-6 sm:p-8">
                <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-[#ECF1F4]">
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-[#009ddf] font-semibold">
                      Field Projects &amp; Thermal Proof
                    </div>
                    <h2 className="matrix-serif text-3xl font-semibold text-[#023A51] mt-1">
                      Executed Across Airports, Free Zones &amp; Industrial Plants
                    </h2>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mt-6">
                  {PORTFOLIO_SHOWCASE.map((proj) => {
                    const isFlir = Boolean(proj.afterImage);
                    const displayedSrc =
                      isFlir && activePortfolioThermalAfter && proj.afterImage
                        ? proj.afterImage
                        : proj.image;
                    return (
                      <div
                        key={proj.id}
                        className="rounded-lg border border-[#DCE5EA] overflow-hidden bg-[#FAFBFD] flex flex-col justify-between"
                      >
                        <div className="relative h-56 bg-[#E5ECF0]">
                          <img
                            src={displayedSrc}
                            alt={proj.title}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute top-3 left-3 text-[11px] font-medium px-2.5 py-1 rounded bg-[#023A51]/90 text-white">
                            {proj.location}
                          </div>
                          <div className="absolute top-3 right-3 text-[11px] px-2.5 py-1 rounded bg-[#4AA485] text-white font-semibold">
                            {proj.proofStat}
                          </div>
                          {isFlir && (
                            <button
                              type="button"
                              onClick={() => setActivePortfolioThermalAfter((v) => !v)}
                              className="absolute bottom-3 right-3 px-3 py-1 rounded bg-white/95 text-[#023A51] text-[11px] font-semibold shadow-sm hover:bg-white"
                            >
                              {activePortfolioThermalAfter
                                ? "Coated 38.1°C · View Uncoated 63°C"
                                : "Uncoated 63°C · View Coated 38.1°C"}
                            </button>
                          )}
                        </div>
                        <div className="p-5">
                          <div className="text-[11px] uppercase tracking-wider text-[#009ddf] font-semibold">
                            {proj.system}
                          </div>
                          <h3 className="matrix-serif text-2xl font-semibold text-[#023A51] mt-1">
                            {proj.title}
                          </h3>
                          <p className="text-xs text-[#4C5C62] mt-2 leading-relaxed">
                            {proj.summary}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-8 pt-6 border-t border-[#ECF1F4] grid lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-5">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#54646A] mb-2">
                      Corporate &amp; Government Clients
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {MATRIX_COMPANY.notableClients.map((cl) => (
                        <span
                          key={cl}
                          className="text-[11px] px-2.5 py-1 rounded bg-[#F2F6F8] border border-[#DCE5EA] text-[#023A51] font-medium"
                        >
                          {cl}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="lg:col-span-7 grid sm:grid-cols-3 gap-3">
                    {VERIFIED_GOOGLE_REVIEWS.map((rev) => (
                      <div
                        key={rev.reviewer}
                        className="rounded border border-[#E2EAEE] bg-[#FAFBFD] p-3.5 text-xs"
                      >
                        <div className="flex items-center gap-0.5 text-[#D97706] mb-1.5">
                          {[0, 1, 2, 3, 4].map((s) => (
                            <Star key={s} className="w-3 h-3 fill-current" />
                          ))}
                        </div>
                        <p className="text-[#37484F] leading-relaxed">&ldquo;{rev.text}&rdquo;</p>
                        <div className="mt-2 font-semibold text-[#023A51] text-[11px]">
                          {rev.reviewer}
                        </div>
                        <div className="text-[10px] text-[#6B7B82]">{rev.location}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Authentic Matrix Offices & Hours Footer */}
              <div className="rounded-xl bg-[#023A51] text-white p-6 sm:p-8 grid md:grid-cols-3 gap-6 text-xs">
                <div>
                  <MatrixBrandMark variant="light-text" />
                  <p className="mt-3 text-[#C2DCE7] leading-relaxed">
                    {MATRIX_COMPANY.legalName} — Commercial &amp; Industrial Building Protection across
                    UAE, Saudi Arabia, Oman, Bahrain &amp; India.
                  </p>
                </div>
                <div className="space-y-2 text-[#D5E9F1]">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#9EE0FF]">
                    Offices &amp; Service Areas
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#9BE2C7] shrink-0 mt-0.5" />
                    <span>Dubai HQ: {MATRIX_COMPANY.address}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#9BE2C7] shrink-0 mt-0.5" />
                    <span>Ajman Office: {MATRIX_COMPANY.ajmanAddress}</span>
                  </div>
                  <div className="text-[#9CC6D6]">
                    Abu Dhabi · Dammam (KSA) · Oman · Trivandrum
                  </div>
                </div>
                <div className="space-y-2 text-[#D5E9F1]">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#9EE0FF]">
                    Direct Contact &amp; Hours
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#9BE2C7]" />
                    <span>{MATRIX_COMPANY.publicPhones.join(" · ")}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-[#9BE2C7]" />
                    <span>
                      {MATRIX_COMPANY.publicEmail} · {MATRIX_COMPANY.contactEmail}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#9BE2C7]" />
                    <span>{MATRIX_COMPANY.officeHours}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 2: FIRSTBIT CRM SYNC & DEDUPLICATION */}
          {activeTab === "crm" && (
            <motion.div
              key="crm"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <div className="bg-white rounded-lg border border-[#DCE5EA] p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#ECF1F4]">
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-[#009ddf] font-semibold">
                      FirstBit ERP / CRM Lead Flow
                    </span>
                    <h2 className="matrix-serif text-3xl font-semibold text-[#023A51] mt-1">
                      Lead Routing &amp; Existing Client Protection
                    </h2>
                    <p className="text-xs sm:text-sm text-[#54646A] mt-1">
                      See how enquiries are structured, checked against existing accounts, and routed
                      to the right GCC office.
                    </p>
                  </div>

                  <div className="inline-flex rounded border border-[#D4DFE5] bg-[#F7FAFC] p-0.5 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => setPayloadViewMode("executive")}
                      className={`px-3 py-1.5 rounded-sm ${
                        payloadViewMode === "executive"
                          ? "bg-[#023A51] text-white"
                          : "text-[#4D5E65]"
                      }`}
                    >
                      Summary View
                    </button>
                    <button
                      type="button"
                      onClick={() => setPayloadViewMode("json")}
                      className={`px-3 py-1.5 rounded-sm inline-flex items-center gap-1 ${
                        payloadViewMode === "json"
                          ? "bg-[#023A51] text-white"
                          : "text-[#4D5E65]"
                      }`}
                    >
                      <Code2 className="w-3.5 h-3.5" />
                      IT Format
                    </button>
                  </div>
                </div>

                <div className="mt-5">
                  <div className="text-xs font-semibold uppercase tracking-wide text-[#54646A] mb-2">
                    Test With Sample Client Types:
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {EXISTING_CLIENT_TEST_LIST.map((client, idx) => {
                      const label = idx === 0 && intakeSubmitted ? companyName : client.company;
                      const active = selectedTestClientIdx === idx;
                      return (
                        <button
                          key={client.company}
                          type="button"
                          onClick={() => setSelectedTestClientIdx(idx)}
                          className={`px-3.5 py-2 rounded-md border text-xs font-medium inline-flex items-center gap-2 transition-colors ${
                            active
                              ? client.isExisting
                                ? "bg-[#FEF3C7] border-[#D97706] text-[#92400E]"
                                : "bg-[#E6F7F0] border-[#4AA485] text-[#15322C]"
                              : "bg-[#FAFBFD] border-[#DCE5EA] text-[#334147] hover:border-[#94B3C2]"
                          }`}
                        >
                          {client.isExisting ? (
                            <ShieldAlert className="w-3.5 h-3.5 text-[#D97706]" />
                          ) : (
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#4AA485]" />
                          )}
                          <span>{label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 grid lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-5 space-y-2.5">
                    {FIRSTBIT_PIPELINE_STEPS.map((st, idx) => {
                      const isGuard = idx === 3;
                      return (
                        <div
                          key={st.step}
                          className={`rounded-md border p-3.5 flex items-start gap-3 ${
                            isGuard && activeAccountCheck.isExisting
                              ? "border-[#F59E0B] bg-[#FFFBEB]"
                              : "border-[#E3ECEF] bg-[#FAFBFD]"
                          }`}
                        >
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[#023A51] text-white shrink-0">
                            {st.step}
                          </span>
                          <div>
                            <div className="text-xs font-semibold text-[#023A51]">{st.title}</div>
                            <div className="text-[11px] text-[#54646A] mt-0.5">{st.detail}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="lg:col-span-7">
                    {payloadViewMode === "executive" ? (
                      <div className="rounded-lg border border-[#D4E1E7] bg-[#F7FAFB] p-6 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#DCE7EC]">
                          <div className="flex items-center gap-2">
                            <Building2 className="w-4 h-4 text-[#023A51]" />
                            <span className="text-sm font-bold text-[#023A51]">
                              {activeAccountCheck.company}
                            </span>
                          </div>
                          <span
                            className={`text-[10.5px] font-semibold px-2.5 py-1 rounded ${
                              activeAccountCheck.isExisting
                                ? "bg-[#FEF3C7] text-[#92400E]"
                                : "bg-[#D1FAE5] text-[#065F46]"
                            }`}
                          >
                            {activeAccountCheck.status}
                          </span>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4 text-xs">
                          <div className="rounded bg-white border border-[#E2EAEE] p-3.5">
                            <div className="text-[10.5px] font-semibold text-[#6B7C83]">
                              ACTION IN FIRSTBIT
                            </div>
                            <div className="font-semibold text-[#023A51] mt-1">
                              {activeAccountCheck.isExisting
                                ? "Attach Activity Note to Existing Record"
                                : "Create Clean New Opportunity"}
                            </div>
                          </div>
                          <div className="rounded bg-white border border-[#E2EAEE] p-3.5">
                            <div className="text-[10.5px] font-semibold text-[#6B7C83]">
                              ROUTED TO DESK
                            </div>
                            <div className="font-semibold text-[#023A51] mt-1">
                              {activeAccountCheck.accountOwner}
                            </div>
                          </div>
                          <div className="rounded bg-white border border-[#E2EAEE] p-3.5">
                            <div className="text-[10.5px] font-semibold text-[#6B7C83]">
                              PROJECT BRIEF
                            </div>
                            <div className="font-semibold text-[#023A51] mt-1">
                              {selectedService.shortName} · {displayArea}
                            </div>
                          </div>
                          <div className="rounded bg-white border border-[#E2EAEE] p-3.5">
                            <div className="text-[10.5px] font-semibold text-[#6B7C83]">
                              ESTIMATED VALUE
                            </div>
                            <div className="font-semibold text-[#4AA485] mt-1">
                              {formatCurrency(estimateMetrics.lowUsd, currency)} –{" "}
                              {formatCurrency(estimateMetrics.highUsd, currency)}
                            </div>
                          </div>
                        </div>

                        <div className="rounded bg-white border border-[#E2EAEE] p-4 text-xs text-[#37484F] leading-relaxed">
                          <div className="font-semibold text-[#023A51] mb-1 flex items-center gap-1.5">
                            <ShieldCheck className="w-4 h-4 text-[#4AA485]" />
                            Protects Existing Client Relationships
                          </div>
                          <p>
                            When an existing client like Dubai Customs, Abu Dhabi Airport (ADAC),
                            Jotun, or Al Ghurair enquires, duplicate checks alert their assigned
                            account owner instead of overwriting records.
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="rounded-lg border border-[#1E2E35] bg-[#0F1A1F] text-[#E2F1F7] p-5">
                        <div className="pb-3 mb-3 border-b border-white/10 text-[11px] font-semibold text-[#7DD3FC]">
                          FirstBit Sync Payload (Confirmed in Week 1 With IT Contact)
                        </div>
                        <pre className="matrix-mono text-[11px] leading-relaxed overflow-x-auto text-[#BBE6F5]">
                          {JSON.stringify(simulatedFirstBitPayload, null, 2)}
                        </pre>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 3: PEAK-SEASON CALL DESK */}
          {activeTab === "voice" && (
            <motion.div
              key="voice"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-lg border border-[#DCE5EA] p-6 sm:p-7 space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#ECF1F4]">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-[#009ddf] font-semibold">
                    Busy &amp; After-Hours Coverage (2,000 Mins/Mo Capacity)
                  </span>
                  <h2 className="matrix-serif text-3xl font-semibold text-[#023A51] mt-1">
                    Peak-Season Call Desk
                  </h2>
                  <p className="text-xs sm:text-sm text-[#54646A] mt-1">
                    Handles overflow calls when primary lines are busy — collects roof size, city,
                    and leak urgency, then sends clean email summaries to Dubai or Ajman estimators.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {VOICE_CALL_SCENARIOS.map((sc, idx) => (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => setSelectedVoiceIdx(idx)}
                      className={`px-3 py-1.5 rounded text-xs font-semibold border transition-colors ${
                        selectedVoiceIdx === idx
                          ? "bg-[#023A51] text-white border-[#023A51]"
                          : "bg-[#F7FAFC] text-[#33464C] border-[#D4E1E7]"
                      }`}
                    >
                      Call {idx + 1}: {sc.crmSummary.city.split(" ")[0]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#54646A] px-1">
                    <span className="font-semibold text-[#023A51]">{currentVoice.title}</span>
                    <span>
                      {currentVoice.callerNumber} · {currentVoice.duration}
                    </span>
                  </div>
                  <div className="rounded-lg border border-[#DCE5EA] bg-[#F8FAFC] p-4 space-y-3">
                    {currentVoice.transcript.map((turn, idx) => {
                      const isBot = turn.speaker.includes("Matrix");
                      return (
                        <div
                          key={idx}
                          className={`rounded-md p-3.5 text-xs leading-relaxed ${
                            isBot
                              ? "bg-[#023A51] text-white ml-6"
                              : "bg-white border border-[#DCE5EA] text-[#191F1E] mr-6"
                          }`}
                        >
                          <div
                            className={`text-[10px] font-semibold uppercase tracking-wider mb-1 ${
                              isBot ? "text-[#7DD3FC]" : "text-[#6D7D84]"
                            }`}
                          >
                            {turn.speaker}
                          </div>
                          <div>{turn.text}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-4">
                  <div className="rounded-lg border border-[#D4E1E7] bg-[#F4F9FC] p-5">
                    <div className="text-[11px] uppercase tracking-wider text-[#009ddf] font-semibold">
                      Summary Dispatched to Matrix Desk
                    </div>
                    <div className="text-xs font-medium text-[#4AA485] mt-1">
                      {currentVoice.status}
                    </div>
                    <div className="mt-4 space-y-2.5 text-xs">
                      <div className="flex justify-between py-1.5 border-b border-[#DCE7EC]">
                        <span className="text-[#5C6E75]">City / Zone</span>
                        <span className="font-semibold text-[#023A51]">
                          {currentVoice.crmSummary.city}
                        </span>
                      </div>
                      <div className="flex justify-between py-1.5 border-b border-[#DCE7EC]">
                        <span className="text-[#5C6E75]">System</span>
                        <span className="font-semibold text-[#023A51]">
                          {currentVoice.crmSummary.system}
                        </span>
                      </div>
                      <div className="flex justify-between py-1.5 border-b border-[#DCE7EC]">
                        <span className="text-[#5C6E75]">Area</span>
                        <span className="font-semibold text-[#023A51]">
                          {currentVoice.crmSummary.areaSqm}
                        </span>
                      </div>
                      <div className="flex justify-between py-1.5 border-b border-[#DCE7EC]">
                        <span className="text-[#5C6E75]">Urgency</span>
                        <span className="font-semibold text-[#B45309]">
                          {currentVoice.crmSummary.priority}
                        </span>
                      </div>
                      <div className="flex justify-between py-1.5">
                        <span className="text-[#5C6E75]">Branch Notified</span>
                        <span className="font-semibold text-[#023A51]">
                          {currentVoice.crmSummary.assignedBranch}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 4: QUOTE RECOVERY & GCC TENDERS */}
          {activeTab === "recovery" && (
            <motion.div
              key="recovery"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="grid lg:grid-cols-12 gap-6 items-start"
            >
              <div className="lg:col-span-6 bg-white rounded-lg border border-[#DCE5EA] p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#ECF1F4]">
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-[#4AA485] font-semibold">
                      Email Follow-Up Sequence
                    </span>
                    <h2 className="matrix-serif text-2xl sm:text-3xl font-semibold text-[#023A51] mt-1">
                      Pending Quotation Recovery
                    </h2>
                  </div>
                  <div className="flex gap-1.5">
                    {RECOVERY_EMAIL_SEQUENCE.map((seq, idx) => (
                      <button
                        key={seq.day}
                        type="button"
                        onClick={() => setSelectedRecoveryIdx(idx)}
                        className={`px-3 py-1.5 rounded text-xs font-semibold border ${
                          selectedRecoveryIdx === idx
                            ? "bg-[#023A51] text-white border-[#023A51]"
                            : "bg-[#F7FAFC] text-[#4D5E65] border-[#D4E1E7]"
                        }`}
                      >
                        {seq.day}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-5 rounded-md border border-[#DCE5EA] bg-[#FAFBFD] p-5 space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#64757B] pb-2.5 border-b border-[#E6ECEF]">
                    <span>
                      <strong>Trigger:</strong> Open Quotation &gt; {currentRecovery.day}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#4AA485] font-medium">
                      <RefreshCw className="w-3 h-3" /> Pauses immediately on reply
                    </span>
                  </div>
                  <div className="text-xs">
                    <span className="text-[#64757B]">Subject: </span>
                    <span className="font-semibold text-[#023A51]">
                      {currentRecovery.subject
                        .replace("[Building Name]", companyName)
                        .replace("[Area]", areaSqm.toLocaleString())
                        .replace("[Ref]", "MX-DXB-2041")}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#34444B] bg-white rounded border border-[#E6ECEF] p-4">
                    {currentRecovery.preview
                      .replace("[Name]", contactName.split(" ")[0] || "Team")
                      .replace(/\[City\]/g, selectedBranch.city.split(" ")[0])}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6 bg-white rounded-lg border border-[#DCE5EA] p-6 space-y-4">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-[#009ddf] font-semibold">
                    6 UAE &amp; Saudi Tender &amp; Vendor Portals
                  </span>
                  <h3 className="matrix-serif text-2xl font-semibold text-[#023A51] mt-1">
                    GCC Opportunity Channels
                  </h3>
                  <p className="text-xs text-[#5C6E75] mt-1">
                    Public procurement, free-zone &amp; developer vendor portals monitored systematically.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  {GCC_OPPORTUNITY_SOURCES.map((src) => (
                    <div
                      key={src.portal}
                      className="rounded-md border border-[#E1E9ED] bg-[#F8FBFD] p-3.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-bold text-[#023A51]">{src.portal}</span>
                        <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-white border border-[#D4E1E7] text-[#4A5A60] shrink-0">
                          {src.region}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#54646A] mt-1.5 leading-relaxed">{src.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Quiet Quick Enquiry & Help Drawer (Zero AI Sparkles Clutter) */}
      <div className="fixed bottom-5 right-5 z-40 matrix-hide-when-quote-prints">
        <AnimatePresence>
          {assistantOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              className="mb-3 w-[335px] sm:w-[365px] rounded-xl border border-[#CBD8DF] bg-white shadow-2xl overflow-hidden"
            >
              <div className="bg-[#023A51] text-white px-4 py-3 flex items-center justify-between">
                <div>
                  <div className="text-xs font-semibold">Matrix Website Assistant Bot</div>
                  <div className="text-[10px] text-[#A4CBD9]">
                    Qualifies Cool Roof, Metal, Concrete &amp; FirstBit Enquiries
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setAssistantOpen(false)}
                  aria-label="Close Matrix project desk"
                  className="text-white/80 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-3.5 max-h-[250px] overflow-y-auto space-y-2.5 bg-[#F8FAFC]">
                {chatMessages.map((m, idx) => (
                  <div
                    key={idx}
                    className={`rounded-lg px-3 py-2 text-xs leading-relaxed ${
                      m.role === "user"
                        ? "bg-[#009ddf] text-white ml-8"
                        : "bg-white border border-[#E1E9ED] text-[#223036] mr-4"
                    }`}
                  >
                    {m.text}
                  </div>
                ))}
              </div>

              <div className="p-3 border-t border-[#E6EDF1] bg-white space-y-2">
                <div className="flex flex-wrap gap-1.5">
                  {ASSISTANT_FAQ_CHIPS.slice(0, 3).map((chip) => (
                    <button
                      key={chip.q}
                      type="button"
                      onClick={() => handleAssistantAsk(chip.q)}
                      className="text-[10.5px] px-2 py-1 rounded bg-[#EDF6FA] text-[#023A51] hover:bg-[#DCEFF8] text-left"
                    >
                      {chip.q}
                    </button>
                  ))}
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleAssistantAsk(chatInput);
                  }}
                  className="flex gap-1.5"
                >
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Ask about Cool Roof, FirstBit, GCC..."
                    className="flex-1 rounded border border-[#CFDCE2] px-2.5 py-1.5 text-xs focus:outline-none focus:border-[#009ddf]"
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 rounded bg-[#023A51] text-white text-xs font-semibold"
                  >
                    Ask
                  </button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setAssistantOpen((o) => !o)}
          className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#023A51] text-white text-xs font-semibold shadow-lg hover:bg-[#01293B] transition-all"
        >
          <MessageSquare className="w-4 h-4 text-[#7DD3FC]" />
          <span className="hidden sm:inline">Website Assistant Bot</span>
          <span className="sm:hidden">Chat</span>
        </button>
      </div>

      {/* Instant Branded Commercial Quote Brief Modal (Clean 1-Page Print / Save PDF) */}
      {quoteModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 matrix-quote-sheet-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Matrix Commercial Estimate PDF Preview"
        >
          <div className="bg-white rounded-xl border border-[#CBD8DF] shadow-2xl max-w-[780px] w-full max-h-[92vh] overflow-y-auto matrix-quote-sheet-card">
            <div className="px-6 py-4 bg-[#F4F8FA] border-b border-[#DCE5EA] flex items-center justify-between gap-3 matrix-no-print">
              <span className="text-xs font-semibold text-[#023A51]">
                Instant Branded Estimate Brief · Ready for Management Sign-Off
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-[#023A51] text-white text-xs font-semibold hover:bg-[#01293B]"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Save / Print Quote PDF
                </button>
                <button
                  type="button"
                  onClick={() => setQuoteModalOpen(false)}
                  className="p-1.5 rounded text-[#54646A] hover:bg-white hover:text-[#191F1E]"
                  aria-label="Close quote preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-7 sm:p-9 space-y-6 text-[#191F1E]">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#DDE5EA]">
                <div>
                  <MatrixBrandMark variant="dark-text" />
                  <div className="text-[11px] text-[#54646A] mt-2">
                    {MATRIX_COMPANY.legalName} · Dubai HQ &amp; GCC Branches
                  </div>
                </div>
                <div className="text-right text-xs">
                  <div className="font-bold text-[#023A51] uppercase tracking-wider">
                    Indicative Project Estimate Brief
                  </div>
                  <div className="text-[#5C6E75] mt-0.5">Ref: MX-EST-2026 · Dec 2026</div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 text-xs bg-[#F8FAFC] border border-[#E2EAEE] rounded-lg p-4">
                <div>
                  <div className="text-[10.5px] font-semibold uppercase text-[#64757B]">
                    Prepared For Facility
                  </div>
                  <div className="text-sm font-bold text-[#023A51] mt-0.5">{companyName}</div>
                  <div className="text-[#4B585D] mt-0.5">Territory: {selectedBranch.city}</div>
                </div>
                <div>
                  <div className="text-[10.5px] font-semibold uppercase text-[#64757B]">
                    Assigned Matrix Office
                  </div>
                  <div className="text-sm font-bold text-[#023A51] mt-0.5">
                    {selectedBranch.branch}
                  </div>
                  <div className="text-[#4B585D] mt-0.5">
                    {MATRIX_COMPANY.publicPhones[0]} · {MATRIX_COMPANY.publicEmail}
                  </div>
                </div>
              </div>

              <div className="border border-[#DCE5EA] rounded-lg overflow-hidden">
                <div className="bg-[#023A51] text-white px-4 py-2.5 text-xs font-semibold flex justify-between">
                  <span>Proposed Coating &amp; Waterproofing Specification</span>
                  <span>Area: {displayArea}</span>
                </div>
                <div className="p-5 grid sm:grid-cols-3 gap-4 text-xs">
                  <div>
                    <div className="text-[#64757B]">Selected System</div>
                    <div className="font-bold text-[#023A51] mt-1">{selectedService.name}</div>
                    <div className="text-[#54646A] mt-1">{selectedService.durabilityNote}</div>
                  </div>
                  <div>
                    <div className="text-[#64757B]">Indicative Budget Range</div>
                    <div className="matrix-serif text-2xl font-bold text-[#023A51] mt-1">
                      {formatCurrency(estimateMetrics.lowUsd, currency)} –{" "}
                      {formatCurrency(estimateMetrics.highUsd, currency)}
                    </div>
                    <div className="text-[#54646A] mt-0.5">Urgency: {urgency}</div>
                  </div>
                  <div>
                    <div className="text-[#64757B]">Thermal / Operational Impact</div>
                    <div className="font-bold text-[#15322C] mt-1">
                      {selectedService.surfaceTempDropC}
                    </div>
                    <div className="text-[#54646A] mt-0.5">
                      {selectedService.coolingKwhPerSqmYear > 0
                        ? currency === "AED"
                          ? `Est. ~${estimateMetrics.annualSavingsAed.toLocaleString()} AED/yr HVAC relief`
                          : `Est. ~$${estimateMetrics.annualSavingsUsd.toLocaleString()} USD/yr HVAC relief`
                        : "Zero factory disruption during cure schedule"}
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-xs text-[#4B585D] space-y-1.5 leading-relaxed">
                <div className="font-semibold text-[#023A51]">Scope Notes &amp; Next Step:</div>
                <ul className="list-disc pl-4 space-y-1">
                  {selectedService.technicalHighlights.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                  <li>
                    Reference Track Record: Dubai Customs, Abu Dhabi Airport (ADAC), Jotun, Al
                    Ghurair, Ajman Free Zone ({MATRIX_COMPANY.ajmanGbpRating}).
                  </li>
                </ul>
              </div>

              <div className="pt-4 border-t border-[#DDE5EA] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#64757B]">
                <span>
                  Note: Indicative planning band only. Final commercial BOQ is issued after physical
                  site inspection inside FirstBit ERP.
                </span>
                <span className="font-semibold text-[#023A51]">{MATRIX_COMPANY.address}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

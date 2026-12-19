import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Database,
  FileText,
  Layers,
  Lock,
  PhoneCall,
  Printer,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import "./matrix.css";
import { EnvelopeArchitectureSvg, MatrixBrandMark, OjasGridMark } from "./MatrixBrandMark";
import {
  AUDIT_BASELINE_CARDS,
  ENTRY_PACKAGES,
  EXECUTIVE_SUMMARY_POINTS,
  FIRSTBIT_PIPELINE_STEPS,
  GCC_OPPORTUNITY_SOURCES,
  MATRIX_ASSETS,
  MATRIX_COMPANY,
  MONTHLY_PLANS,
  MUTUAL_ACTION_PLAN,
  PRICING_LINE_ITEMS,
  PROPOSAL_METADATA,
  RISK_GOVERNANCE_ITEMS,
  ROI_SENSITIVITY_SCENARIOS,
  SYSTEM_PILLARS,
} from "./matrixData";

const SECTION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const USD_TO_AED = 3.6725;

type Currency = "USD" | "AED";

function formatMoney(usd: number, currency: Currency): string {
  if (currency === "AED") {
    const aed = Math.round(usd * USD_TO_AED);
    return `${aed.toLocaleString("en-US")} AED`;
  }
  return `$${usd.toLocaleString("en-US")} USD`;
}

export default function MatrixProposal() {
  const [activePillarIndex, setActivePillarIndex] = useState(0);
  const [envelopeMode, setEnvelopeMode] = useState<"blueprint" | "coated">("coated");
  const [selectedStep, setSelectedStep] = useState(3);
  const [currency, setCurrency] = useState<Currency>("USD");
  const [selectedMonthlyId, setSelectedMonthlyId] = useState<string>("full-voice");

  useEffect(() => {
    const prev = document.title;
    document.title = "Matrix Building Waterproofing — Executive Growth & FirstBit Proposal";
    return () => {
      document.title = prev;
    };
  }, []);

  const activePillar = SYSTEM_PILLARS[activePillarIndex];
  const standaloneTotalUsd = PRICING_LINE_ITEMS.reduce((acc, item) => acc + item.standaloneUsd, 0);
  const partnerTotalUsd = PRICING_LINE_ITEMS.reduce((acc, item) => acc + item.bundledAllocationUsd, 0);
  const partnerSavingsUsd = standaloneTotalUsd - partnerTotalUsd;

  return (
    <div className="matrix-root min-h-screen bg-[#F5F2EC] text-[#191F1E]">
      {/* Sticky Minimal Top Navigation */}
      <header className="matrix-no-print sticky top-0 z-40 bg-[#F5F2EC]/95 backdrop-blur-sm border-b border-[#DED8CC]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <MatrixBrandMark variant="dark-text" />
            <span className="hidden lg:inline-block h-4 w-px bg-[#CEC7B9]" />
            <OjasGridMark tone="dark" />
          </div>

          <nav className="hidden md:flex items-center gap-5 matrix-mono text-[10.5px] tracking-[0.14em] uppercase text-[#4B5250]">
            <a href="#executive" className="hover:text-[#023A51] transition-colors">
              Summary
            </a>
            <a href="#audit" className="hover:text-[#023A51] transition-colors">
              Audit
            </a>
            <a href="#system" className="hover:text-[#023A51] transition-colors">
              System
            </a>
            <a href="#firstbit" className="hover:text-[#023A51] transition-colors">
              FirstBit Sync
            </a>
            <a href="#investment" className="hover:text-[#023A51] transition-colors">
              Pricing &amp; ROI
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium bg-white text-[#191F1E] border border-[#D4CEC2] hover:border-[#191F1E] transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print / PDF</span>
            </button>

            <Link
              to="/matrix"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded text-xs font-semibold bg-[#023A51] text-white hover:bg-[#01293B] transition-colors"
            >
              Live Matrix Demo
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* BAND 1: Limestone Executive Cover (#F5F2EC) */}
      <section className="bg-[#F5F2EC] border-b border-[#DED8CC]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-10 pb-14 sm:pt-14 sm:pb-16">
          {/* Co-branded Cover Strip Visible on PDF Export */}
          <div className="hidden matrix-print-only mb-7 pb-4 border-b border-[#D5CFC2]">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <MatrixBrandMark variant="dark-text" />
                <span className="h-5 w-px bg-[#CFC8BA]" />
                <OjasGridMark tone="dark" />
              </div>
              <div className="text-right matrix-mono text-[10px] tracking-[0.14em] uppercase text-[#5E6663]">
                COMMERCIAL PIPELINE &amp; FIRSTBIT PROPOSAL · DEC 2026
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <p className="matrix-mono text-[11px] tracking-[0.18em] uppercase text-[#5E6663]">
              COMMERCIAL GROWTH &amp; FIRSTBIT INTEGRATION BRIEF · MATRIX × OJASGRID
            </p>
            <div className="matrix-no-print inline-flex items-center rounded border border-[#D4CEC2] bg-white/80 p-0.5 text-[11px] matrix-mono">
              <button
                type="button"
                onClick={() => setCurrency("USD")}
                className={`px-2.5 py-1 rounded-sm transition-colors ${
                  currency === "USD" ? "bg-[#023A51] text-white" : "text-[#4B5250]"
                }`}
              >
                USD $
              </button>
              <button
                type="button"
                onClick={() => setCurrency("AED")}
                className={`px-2.5 py-1 rounded-sm transition-colors ${
                  currency === "AED" ? "bg-[#023A51] text-white" : "text-[#4B5250]"
                }`}
              >
                AED د.إ
              </button>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <h1 className="matrix-serif text-[2.45rem] sm:text-[3.35rem] lg:text-[3.75rem] leading-[1.05] tracking-[-0.015em] text-[#191F1E]">
                More commercial waterproofing contracts into FirstBit,{" "}
                <span className="italic font-medium text-[#023A51]">built for Matrix.</span>
              </h1>
              <p className="mt-5 text-base sm:text-[17px] leading-[1.65] text-[#454D4B] max-w-2xl">
                Designed for {MATRIX_COMPANY.legalName} across {MATRIX_COMPANY.offices.slice(0, 5).join(", ")}.
                Adds commercial sizing tools onto your upcoming website, synchronizes clean leads into
                FirstBit ERP while protecting strategic accounts, automates stalled quotation email
                recovery, and covers busy-hour calls without disrupting estimators.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3 matrix-no-print">
                <Link
                  to="/matrix"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#023A51] text-white text-sm font-medium hover:bg-[#012838] transition-colors"
                >
                  Explore Matrix Demo, Services &amp; Portfolio
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#investment"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded border border-[#BDB6A8] bg-white/80 text-[#191F1E] text-sm font-medium hover:border-[#191F1E] transition-colors"
                >
                  View Launch Packages ({formatMoney(2400, currency)} / {formatMoney(4250, currency)})
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 matrix-print-cover-svg">
              <div className="rounded-lg border border-[#D4CEC2] bg-white p-3.5 shadow-[0_8px_30px_rgba(25,31,30,0.04)]">
                <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#ECE8E0]">
                  <span className="matrix-mono text-[10px] tracking-[0.14em] uppercase text-[#5C6461]">
                    COMMERCIAL WORKFLOW VISUAL
                  </span>
                  <div className="matrix-no-print inline-flex rounded border border-[#D4CEC2] p-0.5 text-[10px] matrix-mono">
                    <button
                      type="button"
                      onClick={() => setEnvelopeMode("blueprint")}
                      className={`px-2 py-0.5 rounded-sm transition-colors ${
                        envelopeMode === "blueprint"
                          ? "bg-[#191F1E] text-white"
                          : "text-[#5C6461]"
                      }`}
                    >
                      BASELINE
                    </button>
                    <button
                      type="button"
                      onClick={() => setEnvelopeMode("coated")}
                      className={`px-2 py-0.5 rounded-sm transition-colors ${
                        envelopeMode === "coated"
                          ? "bg-[#009DDF] text-white"
                          : "text-[#5C6461]"
                      }`}
                    >
                      ENGINEERED
                    </button>
                  </div>
                </div>
                <EnvelopeArchitectureSvg mode={envelopeMode} />
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#D5CFC2] bg-white/85 divide-y sm:divide-y-0 sm:divide-x divide-[#D5CFC2]">
            {PROPOSAL_METADATA.map((meta) => (
              <div key={meta.label} className="px-4 py-3.5">
                <div className="matrix-mono text-[9.5px] tracking-[0.16em] uppercase text-[#6D7572]">
                  {meta.label}
                </div>
                <div className="mt-1 text-[13.5px] font-semibold text-[#191F1E]">
                  {meta.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BAND 1B: Standalone Executive Summary & Defensible ROI Matrix (#FAF8F4) */}
      <motion.section
        id="executive"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.45, ease: SECTION_EASE }}
        className="bg-[#FAF8F4] border-b border-[#E4DEC9]"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-12 sm:py-14">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
            <div>
              <div className="matrix-mono text-[11px] tracking-[0.18em] uppercase text-[#023A51]">
                EXECUTIVE BRIEF · MANAGEMENT OVERVIEW
              </div>
              <h2 className="matrix-serif text-3xl sm:text-4xl mt-1 text-[#191F1E]">
                Built for internal leadership review without adding operational overhead.
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-5 mb-8">
            {EXECUTIVE_SUMMARY_POINTS.map((pt, i) => (
              <div key={pt.title} className="rounded-md border border-[#E2DDD0] bg-white p-5">
                <div className="matrix-mono text-[10px] uppercase tracking-[0.14em] text-[#4AA485] font-semibold">
                  0{i + 1} // EXECUTIVE TAKEAWAY
                </div>
                <h3 className="matrix-serif text-2xl font-semibold text-[#191F1E] mt-1.5">
                  {pt.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#454D4B]">{pt.text}</p>
              </div>
            ))}
          </div>

          {/* Conservative -> Expected Payback Sensitivity Table */}
          <div className="rounded-md border border-[#D8D2C3] bg-white overflow-hidden">
            <div className="px-5 py-3 bg-[#F1EDE4] border-b border-[#DED8C8] flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#191F1E]">
                <TrendingUp className="w-4 h-4 text-[#023A51]" />
                <span>Illustrative Payback Sensitivity (Based on UAE Industrial Contract Sizes)</span>
              </div>
              <span className="matrix-mono text-[10px] text-[#5C6461]">
                CALIBRATED WITH MATRIX TICKET AVERAGES IN WEEK 1
              </span>
            </div>
            <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#ECE7DA]">
              {ROI_SENSITIVITY_SCENARIOS.map((sc) => (
                <div key={sc.scenario} className="p-5">
                  <div className="matrix-mono text-[10px] uppercase tracking-[0.14em] text-[#023A51] font-semibold">
                    {sc.scenario}
                  </div>
                  <div className="text-sm font-bold text-[#191F1E] mt-1">{sc.cadence}</div>
                  <div className="text-xs text-[#54605D] mt-0.5">{sc.assumedJobBand}</div>
                  <div className="mt-3 text-sm font-semibold text-[#15322C]">
                    {sc.quarterlyImpact}
                  </div>
                  <p className="mt-1 text-xs text-[#5A6663]">{sc.paybackSummary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* BAND 2: 01 Current Baseline & Verified Ecosystem (#FFFFFF) */}
      <motion.section
        id="audit"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.45, ease: SECTION_EASE }}
        className="bg-white border-b border-[#E5E7EB]"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <div className="matrix-mono text-[11px] tracking-[0.18em] uppercase text-[#023A51]">
                01 / WHERE MATRIX STANDS TODAY
              </div>
              <h2 className="matrix-serif text-3xl sm:text-4xl mt-1.5 text-[#191F1E]">
                Established regional reputation. Avoidable enquiry leakage.
              </h2>
            </div>
            <p className="text-sm text-[#54605D] max-w-md">
              Backed by 10+ years since 2015 ({MATRIX_COMPANY.ajmanGbpRating}) and public works for{" "}
              {MATRIX_COMPANY.notableClients.slice(0, 5).join(", ")}.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {AUDIT_BASELINE_CARDS.map((card) => (
              <div
                key={card.index}
                className="rounded-md border border-[#E2E6E8] bg-[#FAFBFB] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="matrix-mono text-[10px] tracking-[0.16em] uppercase px-2 py-0.5 rounded bg-[#E6F4FA] text-[#023A51] font-medium">
                      {card.tag}
                    </span>
                    <span className="matrix-mono text-xs text-[#8A9497]">{card.index}</span>
                  </div>
                  <h3 className="matrix-serif text-2xl font-semibold text-[#191F1E]">
                    {card.headline}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475250]">{card.finding}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#E6EAEB] text-xs leading-relaxed text-[#5F6967]">
                  <span className="font-semibold text-[#191F1E]">Commercial cost if unchanged: </span>
                  {card.commercialImpact}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-md border border-[#DDE7EB] bg-[#F4F8FA] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#33464C]">
            <div>
              <span className="font-semibold text-[#023A51]">Preserves Existing Spend: </span>
              Your queued new website, in-house marketing team, and{" "}
              <a
                href={MATRIX_ASSETS.firstBitCaseStudyUrl}
                target="_blank"
                rel="noreferrer"
                className="underline decoration-[#009ddf] underline-offset-2 font-medium"
              >
                FirstBit ERP
              </a>{" "}
              stay 100% intact across {MATRIX_COMPANY.offices.join(" · ")}.
            </div>
            <span className="matrix-mono text-[10px] uppercase tracking-[0.14em] text-[#023A51]">
              MODULAR ADD-ON LAYER
            </span>
          </div>
        </div>
      </motion.section>

      {/* BAND 3: 02 Six-Module Growth System (#EFECE4 Warm Travertine Stone) */}
      <motion.section
        id="system"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.45, ease: SECTION_EASE }}
        className="bg-[#EFECE4] border-b border-[#DCD6C8]"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
          <div className="mb-8">
            <div className="matrix-mono text-[11px] tracking-[0.18em] uppercase text-[#5A6260]">
              02 / THE SYSTEM — SIX PRACTICAL MODULES
            </div>
            <h2 className="matrix-serif text-3xl sm:text-4xl mt-1.5 text-[#191F1E]">
              Comprehensive commercial capture from site visit to signed quote.
            </h2>
          </div>

          {/* Interactive Screen Explorer */}
          <div className="matrix-no-print grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 divide-y divide-[#D7D0C2] border-t border-b border-[#D7D0C2]">
              {SYSTEM_PILLARS.map((pillar, idx) => {
                const isActive = idx === activePillarIndex;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActivePillarIndex(idx)}
                    className={`w-full text-left py-4 px-3 flex items-center justify-between gap-4 transition-colors ${
                      isActive ? "bg-white/90" : "hover:bg-white/40"
                    }`}
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span className="matrix-mono text-xs text-[#6B726F] shrink-0">
                        {pillar.number}
                      </span>
                      <span
                        className={`matrix-serif text-xl sm:text-2xl truncate ${
                          isActive ? "text-[#023A51] font-semibold" : "text-[#2E3432]"
                        }`}
                      >
                        {pillar.shortTitle}
                      </span>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        isActive ? "text-[#023A51] translate-x-0.5" : "text-[#9CA39F]"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePillar.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: SECTION_EASE }}
                  className="rounded-lg border border-[#D4CEC2] bg-white p-6 sm:p-8 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#ECE8E0]">
                    <span className="matrix-mono text-[10.5px] tracking-[0.16em] uppercase text-[#023A51] font-medium">
                      MODULE {activePillar.number}
                    </span>
                    <span className="matrix-mono text-[10.5px] px-2.5 py-0.5 rounded bg-[#EAF6F1] text-[#15322C]">
                      {activePillar.metricLabel}: {activePillar.metricValue}
                    </span>
                  </div>

                  <h3 className="matrix-serif text-2xl sm:text-3xl font-semibold text-[#191F1E] mt-5">
                    {activePillar.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-medium text-[#023A51]">
                    {activePillar.audienceNeed}
                  </p>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#475250]">
                    {activePillar.summary}
                  </p>

                  <div className="mt-6 space-y-2.5">
                    {activePillar.deliverables.map((item) => (
                      <div key={item} className="flex items-start gap-2.5 text-sm text-[#262E2C]">
                        <Check className="w-4 h-4 text-[#4AA485] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#ECE8E0] flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-[#6B726F]">Live preview available</span>
                    <Link
                      to={`/matrix?tab=${activePillar.demoTabHint}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#023A51] hover:underline underline-offset-4"
                    >
                      Open {activePillar.shortTitle} in Demo
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Complete 6-Module Detailed View Automatically Printed Into PDF */}
          <div className="hidden matrix-print-only grid grid-cols-2 gap-4">
            {SYSTEM_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="rounded border border-[#D4CEC2] bg-white p-4 matrix-print-section"
              >
                <div className="matrix-mono text-[9.5px] uppercase text-[#023A51] font-semibold">
                  {pillar.number} // {pillar.shortTitle}
                </div>
                <h4 className="matrix-serif text-lg font-semibold text-[#191F1E] mt-1">
                  {pillar.title}
                </h4>
                <p className="mt-1.5 text-[11px] leading-relaxed text-[#475250]">
                  {pillar.summary}
                </p>
                <ul className="mt-2 space-y-1 text-[10.5px] text-[#262E2C]">
                  {pillar.deliverables.map((d) => (
                    <li key={d}>• {d}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* BAND 4: 03 FirstBit ERP & CRM Integration + Verified GCC Tender Portals (#F4F7F8) */}
      <motion.section
        id="firstbit"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.45, ease: SECTION_EASE }}
        className="bg-[#F4F7F8] border-b border-[#DCE4E8]"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <div className="matrix-mono text-[11px] tracking-[0.18em] uppercase text-[#023A51]">
                03 / FIRSTBIT ERP SYNC &amp; GCC PORTAL TARGETING
              </div>
              <h2 className="matrix-serif text-3xl sm:text-4xl mt-1.5 text-[#191F1E]">
                How leads land cleanly inside your existing FirstBit setup.
              </h2>
            </div>
            <Link
              to="/matrix?tab=crm"
              className="matrix-no-print inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-[#B9CBD3] bg-white text-xs font-semibold text-[#023A51] hover:border-[#023A51] transition-colors"
            >
              <Database className="w-3.5 h-3.5" />
              Test Live CRM Routing Demo
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-2.5">
            {FIRSTBIT_PIPELINE_STEPS.map((item, idx) => {
              const active = idx === selectedStep;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setSelectedStep(idx)}
                  className={`text-left rounded-md p-3.5 border transition-all flex flex-col justify-between ${
                    active
                      ? "bg-[#023A51] text-white border-[#023A51] shadow-sm"
                      : "bg-white text-[#191F1E] border-[#DCE4E8] hover:border-[#8DB6C7]"
                  }`}
                >
                  <span
                    className={`matrix-mono text-[10px] tracking-[0.14em] ${
                      active ? "text-[#7DD3FC]" : "text-[#009DDF]"
                    }`}
                  >
                    STEP {item.step}
                  </span>
                  <div className="mt-2 text-xs font-semibold leading-snug">{item.title}</div>
                </button>
              );
            })}
          </div>

          <div className="mt-4 rounded-md border border-[#D4E0E5] bg-white p-5 sm:p-6 grid lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7">
              <div className="matrix-mono text-[10.5px] uppercase tracking-[0.16em] text-[#023A51]">
                STEP {FIRSTBIT_PIPELINE_STEPS[selectedStep].step} //{" "}
                {FIRSTBIT_PIPELINE_STEPS[selectedStep].title}
              </div>
              <p className="mt-2 text-sm sm:text-base text-[#364144] leading-relaxed">
                {FIRSTBIT_PIPELINE_STEPS[selectedStep].detail}
              </p>
              <p className="mt-3 text-xs text-[#647073]">
                Final connector method (API, webhook bridge, or scheduled import) is confirmed cleanly
                with your IT contact during Days 1–3 discovery — never forced before verification.
              </p>
            </div>
            <div className="lg:col-span-5 rounded bg-[#F7FAFB] border border-[#E2EAED] p-4 matrix-mono text-[11px] text-[#1E333B] leading-relaxed">
              <div className="text-[10px] uppercase tracking-[0.14em] text-[#5C727A] mb-1.5">
                STRATEGIC ACCOUNT DUPLICATE GUARD
              </div>
              <div className="text-[#023A51]">
                {MATRIX_COMPANY.notableClients.slice(0, 8).join(" · ")}
              </div>
              <div className="mt-2 text-[10px] text-[#4AA485]">
                ✓ Known enterprise clients route internally — never cold-pitched or duplicated.
              </div>
            </div>
          </div>

          {/* 6 Monitored GCC Tender & Developer Portals */}
          <div className="mt-8">
            <div className="matrix-mono text-[10.5px] uppercase tracking-[0.16em] text-[#546368] mb-3">
              REGIONAL UAE &amp; KSA OPPORTUNITY CHANNELS TRACKED ALONGSIDE DIRECT OUTREACH
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {GCC_OPPORTUNITY_SOURCES.map((src) => (
                <div key={src.portal} className="rounded border border-[#D7E2E7] bg-white p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#023A51]">{src.portal}</span>
                    <span className="matrix-mono text-[9.5px] px-1.5 py-0.5 rounded bg-[#F1F6F8] text-[#47585E]">
                      {src.region}
                    </span>
                  </div>
                  <p className="text-[11.5px] text-[#4B585D] mt-1.5 leading-relaxed">{src.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* BAND 5: 04 Deliverables & Governance Risk Shield (#15322C Cedar Green) */}
      <motion.section
        id="deliverables"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.45, ease: SECTION_EASE }}
        className="bg-[#15322C] text-[#F4EFE6] matrix-print-section"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-8 border-b border-[#2D5048]">
            <div>
              <div className="matrix-mono text-[11px] tracking-[0.18em] uppercase text-[#9CC5B8]">
                04 / DELIVERABLES &amp; OWNERSHIP SAFEGUARDS
              </div>
              <h2 className="matrix-serif text-3xl sm:text-5xl mt-2 text-[#F4EFE6]">
                Low-risk implementation,{" "}
                <span className="italic font-normal text-[#CBE3D9]">Matrix owns everything.</span>
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 py-8">
            {RISK_GOVERNANCE_ITEMS.map((item, idx) => (
              <div
                key={item.label}
                className="rounded-md border border-[#2D5048] bg-[#193A33] p-5 flex items-start gap-3.5"
              >
                <Lock className="w-4 h-4 text-[#9CC5B8] shrink-0 mt-1" />
                <div>
                  <div className="matrix-mono text-[10px] text-[#9CC5B8] uppercase tracking-[0.12em]">
                    SAFEGUARD 0{idx + 1}
                  </div>
                  <h3 className="matrix-serif text-2xl text-white mt-0.5">{item.label}</h3>
                  <p className="mt-1.5 text-sm text-[#D7E6E0] leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* BAND 6: 05 Pricing, Q1 Discount, Line-Item Table & Mutual Action Plan (#1E1D1B) */}
      <motion.section
        id="investment"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.45, ease: SECTION_EASE }}
        className="bg-[#1E1D1B] text-[#F5F2EC]"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
          <div className="text-center max-w-3xl mx-auto">
            <div className="matrix-mono text-[11px] tracking-[0.18em] uppercase text-[#9BE2C7]">
              05 / COMMERCIAL INVESTMENT &amp; Q1 PARTNER DISCOUNT (-45%)
            </div>
            <div className="mt-3 flex flex-wrap items-baseline justify-center gap-x-4 gap-y-1">
              <span className="matrix-mono text-lg text-[#8D867B] line-through">
                {formatMoney(standaloneTotalUsd, currency)}
              </span>
              <span className="matrix-serif text-5xl sm:text-6xl font-semibold text-[#F5F2EC]">
                {formatMoney(partnerTotalUsd, currency)}
              </span>
            </div>
            <p className="matrix-mono text-[11px] tracking-[0.14em] uppercase text-[#4AA485] mt-2">
              COMPLETE 6-MODULE SUITE · SAVING {formatMoney(partnerSavingsUsd, currency)} + MONTH 1 OPS INCLUDED FREE
            </p>
            <p className="mt-4 text-sm text-[#CEC7BC] leading-relaxed">
              Respecting your recent investments in FirstBit ERP and your upcoming website launch, choose
              either the <strong className="text-white">Full 6-Module Partner Suite ({formatMoney(4250, currency)})</strong>{" "}
              or begin cleanly with the <strong className="text-white">Phase-1 Essential Plug-In ({formatMoney(2400, currency)})</strong>.
            </p>
          </div>

          <div className="mt-9 grid lg:grid-cols-2 gap-6 matrix-print-section">
            {ENTRY_PACKAGES.map((pkg, idx) => (
              <div
                key={pkg.id}
                className={`rounded-lg border p-6 sm:p-7 flex flex-col justify-between ${
                  idx === 0
                    ? "border-[#4AA485] bg-[#242926]"
                    : "border-[#3E3A35] bg-[#252320]"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="matrix-mono text-[10px] px-2.5 py-0.5 rounded bg-[#4AA485]/20 text-[#9BE2C7]">
                      {pkg.badge}
                    </span>
                    <span className="matrix-mono text-xs text-[#8D867B] line-through">
                      {formatMoney(pkg.anchorUsd, currency)}
                    </span>
                  </div>
                  <h3 className="matrix-serif text-3xl text-white mt-3">{pkg.name}</h3>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="matrix-serif text-4xl sm:text-5xl font-semibold text-white">
                      {formatMoney(pkg.priceUsd, currency)}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-[#9BE2C7] font-medium">
                    {currency === "AED"
                      ? `Split ${formatMoney(Math.round(pkg.priceUsd / 2), "AED")} kickoff + ${formatMoney(
                          Math.round(pkg.priceUsd / 2),
                          "AED",
                        )} on staging sign-off`
                      : pkg.splitNote}
                  </p>

                  <div className="mt-5 space-y-2.5 text-sm">
                    {pkg.highlights.map((h) => (
                      <div key={h} className="flex items-start gap-2.5">
                        <span className="mt-0.5 inline-flex w-4 h-4 rounded-sm bg-[#4AA485] text-[#121917] items-center justify-center shrink-0">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </span>
                        <span className="text-[#EDEAE4]">{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 text-xs text-[#CBE3D9]">
                  {pkg.bonusNote}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-9 rounded-lg border border-[#36332F] bg-[#252320] overflow-hidden matrix-print-section">
            <div className="px-5 py-3.5 border-b border-[#36332F] flex flex-wrap items-center justify-between gap-2 bg-[#2B2824]">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#4AA485]" />
                <span className="matrix-mono text-[11px] tracking-[0.14em] uppercase text-[#F5F2EC]">
                  TRANSPARENT LINE-BY-LINE COST ALLOCATION
                </span>
              </div>
              <span className="matrix-mono text-[10px] text-[#9E978B]">
                STANDALONE {formatMoney(standaloneTotalUsd, currency)} → CONSOLIDATED{" "}
                {formatMoney(partnerTotalUsd, currency)}
              </span>
            </div>

            <div className="divide-y divide-[#34312C]">
              {PRICING_LINE_ITEMS.map((item) => (
                <div
                  key={item.code}
                  className="p-5 sm:px-6 grid lg:grid-cols-12 gap-4 items-center"
                >
                  <div className="lg:col-span-5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="matrix-mono text-[10.5px] px-2 py-0.5 rounded bg-[#36332E] text-[#9ED9C3]">
                        {item.code}
                      </span>
                      <h3 className="text-sm sm:text-[15px] font-semibold text-white">
                        {item.module}
                      </h3>
                      {item.inPhaseOne && (
                        <span className="matrix-mono text-[9.5px] px-1.5 py-0.5 rounded bg-[#023A51] text-[#9EE0FF]">
                          INCLUDED IN PHASE-1
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#C7C0B5]">{item.whatItCovers}</p>
                  </div>

                  <div className="lg:col-span-4 text-xs leading-relaxed text-[#B2ABA0]">
                    <span className="matrix-mono text-[10px] uppercase tracking-[0.12em] text-[#8D867B] block mb-0.5">
                      Operational Purpose
                    </span>
                    {item.whyThisPrice}
                  </div>

                  <div className="lg:col-span-3 lg:text-right">
                    <div className="matrix-mono text-[10px] text-[#8D867B] line-through">
                      Standard: {formatMoney(item.standaloneUsd, currency)}
                    </div>
                    <div className="matrix-mono text-base font-semibold text-[#4AA485]">
                      {formatMoney(item.bundledAllocationUsd, currency)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 rounded-lg border border-[#3E3A35] bg-[#252320] p-6 sm:p-7 matrix-print-section">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-[#36332E]">
              <div>
                <div className="matrix-mono text-[10px] tracking-[0.16em] uppercase text-[#9BE2C7]">
                  MONTHLY OPERATIONS · BEGINS ONLY AFTER LIVE LAUNCH (MONTH 1 INCLUDED FREE IN FULL BUILD)
                </div>
                <div className="text-xs text-[#A39B8F] mt-1">
                  Month-to-month terms — adjust or cancel anytime with 30-day written notice.
                </div>
              </div>
              <div className="matrix-no-print inline-flex rounded border border-[#45413B] p-0.5 text-[11px] matrix-mono">
                {MONTHLY_PLANS.map((plan) => (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => setSelectedMonthlyId(plan.id)}
                    className={`px-3 py-1 rounded-sm transition-colors ${
                      selectedMonthlyId === plan.id
                        ? "bg-[#4AA485] text-[#111A17] font-semibold"
                        : "text-[#C7C0B5] hover:text-white"
                    }`}
                  >
                    {formatMoney(plan.monthlyUsd, currency)}/mo
                  </button>
                ))}
              </div>
            </div>

            {MONTHLY_PLANS.filter((p) => p.id === selectedMonthlyId).map((plan) => (
              <div key={plan.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                  <div>
                    <span className="matrix-mono text-[10px] px-2 py-0.5 rounded bg-[#4AA485]/20 text-[#9BE2C7]">
                      {plan.badge}
                    </span>
                    <h4 className="matrix-serif text-3xl text-white mt-1.5">{plan.name}</h4>
                  </div>
                  <div className="matrix-serif text-4xl font-semibold text-white">
                    {formatMoney(plan.monthlyUsd, currency)}
                    <span className="text-sm font-normal text-[#A39B8F]"> / month</span>
                  </div>
                </div>
                <p className="text-xs text-[#CEC7BC] mb-4">{plan.summary}</p>
                <div className="grid md:grid-cols-2 gap-3">
                  {plan.breakdown.map((row) => (
                    <div
                      key={row.label}
                      className="rounded bg-[#1E1D1B] border border-[#322F2B] px-4 py-3 flex items-start justify-between gap-4"
                    >
                      <div>
                        <div className="text-xs font-medium text-[#F5F2EC]">{row.label}</div>
                        <div className="text-[11px] text-[#9E978B] mt-0.5">{row.why}</div>
                      </div>
                      <span className="matrix-mono text-xs font-semibold text-[#9BE2C7] shrink-0">
                        {currency === "AED"
                          ? `${Math.round(Number(row.cost.replace("$", "")) * USD_TO_AED).toLocaleString()} AED`
                          : `${row.cost} USD`}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Clear Mutual Action Plan (Exact What Happens Next Table) */}
          <div className="mt-10 rounded-lg border border-[#36332F] bg-[#252320] overflow-hidden matrix-print-section">
            <div className="px-5 py-3.5 border-b border-[#36332F] bg-[#2B2824]">
              <span className="matrix-mono text-[11px] tracking-[0.16em] uppercase text-[#D6B484]">
                MUTUAL ACTION PLAN · EXACT NEXT STEPS AFTER APPROVAL
              </span>
            </div>
            <div className="divide-y divide-[#34312C]">
              {MUTUAL_ACTION_PLAN.map((row) => (
                <div key={row.step} className="px-5 py-3.5 grid md:grid-cols-12 gap-3 items-center text-xs">
                  <div className="md:col-span-3 flex items-center gap-2.5">
                    <span className="matrix-mono text-[11px] font-semibold text-[#D6B484]">
                      {row.step}
                    </span>
                    <span className="font-semibold text-white">{row.phase}</span>
                  </div>
                  <div className="md:col-span-2 matrix-mono text-[#9BE2C7]">{row.timing}</div>
                  <div className="md:col-span-3 text-[#C7C0B5]">
                    Owners: {row.matrixOwner} / {row.ojasgridOwner}
                  </div>
                  <div className="md:col-span-4 text-[#EDEAE4]">{row.outcome}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* Co-Branded Footer (#F5F2EC) */}
      <footer className="bg-[#F5F2EC] border-t border-[#DED8CC] matrix-print-section">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <ShieldCheck className="w-5 h-5 text-[#023A51]" />
              <span className="matrix-mono text-[11px] tracking-[0.16em] uppercase text-[#023A51]">
                READY FOR MATRIX MANAGEMENT REVIEW
              </span>
            </div>
            <h3 className="matrix-serif text-3xl text-[#191F1E]">
              Start Phase-1 at {formatMoney(1200, currency)} kickoff or lock the Full Suite today.
            </h3>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-[#4F5856]">
              <OjasGridMark tone="dark" />
              <span>
                Prepared for {MATRIX_COMPANY.legalName} ·{" "}
                <a
                  href="mailto:founder@ojasgrid.com"
                  className="underline decoration-[#023A51] underline-offset-2"
                >
                  founder@ojasgrid.com
                </a>
              </span>
            </div>
          </div>

          <div className="matrix-no-print flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded border border-[#BDB6A8] bg-white text-sm font-medium text-[#191F1E] hover:border-[#191F1E] transition-colors"
            >
              <Printer className="w-4 h-4" />
              Save Full Co-Branded PDF
            </button>
            <Link
              to="/matrix"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#023A51] text-white text-sm font-semibold hover:bg-[#01293B] transition-colors"
            >
              <Layers className="w-4 h-4" />
              Open Matrix Demo &amp; Portfolio
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              to="/matrix?tab=voice"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded bg-[#E6F4FA] text-[#023A51] text-xs font-semibold hover:bg-[#D4ECF7] transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              Call Desk Demo
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

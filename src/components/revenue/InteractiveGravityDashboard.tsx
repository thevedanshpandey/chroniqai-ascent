import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Activity,
  Building2,
  Calendar,
  CalendarCheck2,
  CheckCircle2,
  Eye,
  EyeOff,
  MessageSquare,
  Radar,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { ChroniqBrandLogo } from "@/components/chroniq/ChroniqBrandLogo";

interface InteractiveGravityDashboardProps {
  compact?: boolean;
  maxFeedItems?: number;
}

type GravityTabId =
  | "intelligence"
  | "research"
  | "conversations"
  | "qualification"
  | "meetings";

const TABS: { id: GravityTabId; label: string; icon: React.ElementType }[] = [
  { id: "intelligence", label: "Buyer Intelligence", icon: Radar },
  { id: "research", label: "Account Research", icon: Building2 },
  { id: "conversations", label: "Conversations", icon: MessageSquare },
  { id: "qualification", label: "Qualification", icon: ShieldCheck },
  { id: "meetings", label: "Booked Meetings", icon: Calendar },
];

const PIPELINE_SERIES_DEMO = [
  { label: "Wk 1", pipelineK: 28, meetings: 4 },
  { label: "Wk 2", pipelineK: 46, meetings: 7 },
  { label: "Wk 3", pipelineK: 68, meetings: 11 },
  { label: "Wk 4", pipelineK: 92, meetings: 16 },
  { label: "Wk 5", pipelineK: 118, meetings: 22 },
  { label: "Wk 6", pipelineK: 145, meetings: 29 },
];

const CONVERSION_FUNNEL_DEMO = [
  { stage: "Buyer Signals", count: 142, pct: 100 },
  { stage: "Researched ICPs", count: 84, pct: 59 },
  { stage: "Active Dialogues", count: 34, pct: 24 },
  { stage: "Confirmed Calls", count: 9, pct: 6.3 },
];

const DEMO_SIGNALS = [
  {
    account: "Northstar Cloud",
    role: "VP of Engineering",
    signal: "Expanded platform engineering team (+6 hires) · Series B",
    priority: "High Intent",
    time: "4m ago",
  },
  {
    account: "Vektor Systems",
    role: "Chief Revenue Officer",
    signal: "Evaluating outbound infrastructure post Q3 pipeline review",
    priority: "High Intent",
    time: "11m ago",
  },
  {
    account: "Helios FinTech",
    role: "Managing Director",
    signal: "Shared notes on enterprise GTM capacity & SDR ramp lag",
    priority: "Priority",
    time: "19m ago",
  },
];

const RESEARCH_ACCOUNTS = [
  {
    id: "northstar",
    name: "Northstar Cloud Infrastructure",
    segment: "Enterprise Cloud · Series B",
    fitScore: 96,
    summary:
      "Scaling enterprise infrastructure ahead of Q4 expansion. Recent leadership hiring spike signals immediate demand for executive pipeline velocity.",
    stakeholders: [
      { role: "VP of Engineering", weight: "Primary Buyer", score: "96%" },
      { role: "Chief Revenue Officer", weight: "Economic Sponsor", score: "92%" },
      { role: "Head of Growth", weight: "Champion", score: "88%" },
    ],
    attribution: [
      { channel: "Hiring Trigger", weight: 44 },
      { channel: "GTM Post Signal", weight: 29 },
      { channel: "Peer Referral", weight: 17 },
      { channel: "Profile Visit", weight: 10 },
    ],
  },
  {
    id: "vektor",
    name: "Vektor Revenue Systems",
    segment: "B2B SaaS · $18M ARR",
    fitScore: 91,
    summary:
      "Transitioning upmarket from SMB self-serve to mid-market annual contracts ($24K+ ACV). Requires founder-led executive outreach.",
    stakeholders: [
      { role: "Chief Revenue Officer", weight: "Primary Buyer", score: "94%" },
      { role: "VP Demand Gen", weight: "Technical Evaluator", score: "89%" },
      { role: "Co-Founder & CEO", weight: "Final Sign-off", score: "90%" },
    ],
    attribution: [
      { channel: "Hiring Trigger", weight: 38 },
      { channel: "GTM Post Signal", weight: 35 },
      { channel: "Peer Referral", weight: 19 },
      { channel: "Profile Visit", weight: 8 },
    ],
  },
];

const THREADS_DEMO = [
  {
    id: "northstar",
    person: "VP Engineering · Northstar",
    stage: "Calendar Link Accepted",
    messages: [
      {
        sender: "Executive Profile",
        text: "Noticed Northstar added six platform engineers ahead of your Q4 enterprise rollout. How is leadership keeping senior AEs focused on technical discovery instead of cold prospecting?",
        meta: "Signal-triggered opener · Sample",
        inbound: false,
      },
      {
        sender: "VP Engineering · Northstar",
        text: "Timely note — our AEs are spending too many hours chasing unvetted lists. Open to seeing how your signal-led workflow structures executive outreach.",
        meta: "Positive intent · 8m response",
        inbound: true,
      },
      {
        sender: "Executive Profile",
        text: "Happy to walk through the exact signal routing model and calendar workflow. Does Tuesday 10:30 AM EST work for a focused 20-minute review?",
        meta: "Qualified routing · Confirmed",
        inbound: false,
      },
    ],
  },
  {
    id: "vektor",
    person: "CRO · Vektor Systems",
    stage: "Pre-Call Qualified",
    messages: [
      {
        sender: "Executive Profile",
        text: "Saw your team moving upmarket toward $24K+ annual contracts. Curious how you are building predictable mid-market pipeline without adding SDR headcount?",
        meta: "Offer-aligned opener · Sample",
        inbound: false,
      },
      {
        sender: "CRO · Vektor Systems",
        text: "SDR ramp lag has been our exact bottleneck this quarter. Send over Wednesday availability and we can look at your infrastructure.",
        meta: "Calendar ready · High priority",
        inbound: true,
      },
    ],
  },
];

const DEMO_QUALIFICATION = [
  { criterion: "B2B Offer ACV Fit", value: "$15,000+ ACV Verified", score: "100%", status: "Passed" },
  { criterion: "Decision-Maker Authority", value: "VP / C-Suite / Founder", score: "96%", status: "Passed" },
  { criterion: "Active Buying Window", value: "Hiring & GTM Expansion Signal", score: "94%", status: "Passed" },
  { criterion: "Account Safety & Pacing", value: "Strict Daily Limits Respected", score: "100%", status: "Healthy" },
];

const WEEKLY_SLOTS_DEMO = [
  {
    id: "mon-1",
    day: "Mon",
    time: "09:30 AM",
    account: "Atlas Cloud Security",
    role: "VP Sales",
    acv: "$28K ACV Fit",
    status: "Brief Ready",
    signal: "Expanded Enterprise Sales (+4 AEs)",
  },
  {
    id: "tue-1",
    day: "Tue",
    time: "10:30 AM",
    account: "Northstar Cloud",
    role: "VP Engineering",
    acv: "$36K ACV Fit",
    status: "Confirmed",
    signal: "Series B Platform Expansion",
  },
  {
    id: "wed-1",
    day: "Wed",
    time: "02:00 PM",
    account: "Vektor Systems",
    role: "CRO",
    acv: "$24K ACV Fit",
    status: "Confirmed",
    signal: "Upmarket GTM Shift",
  },
  {
    id: "thu-1",
    day: "Thu",
    time: "11:15 AM",
    account: "Helios FinTech",
    role: "Managing Director",
    acv: "$42K ACV Fit",
    status: "Invite Accepted",
    signal: "Pipeline Capacity Review",
  },
  {
    id: "fri-1",
    day: "Fri",
    time: "01:30 PM",
    account: "Meridian Ops AI",
    role: "Founder & CEO",
    acv: "$30K ACV Fit",
    status: "Confirmed",
    signal: "New Product Launch Cohort",
  },
];

const NOTIFICATIONS_DEMO = [
  "Calendar Sync: VP Engineering (Northstar Cloud) confirmed Tue 10:30 AM · Sample",
  "Calendar Sync: CRO (Vektor Systems) confirmed Wed 02:00 PM · Sample",
  "Calendar Sync: Managing Director (Helios FinTech) confirmed Thu 11:15 AM · Sample",
];

export function InteractiveGravityDashboard({
  compact = false,
  maxFeedItems = 3,
}: InteractiveGravityDashboardProps) {
  const [activeTab, setActiveTab] = useState<GravityTabId>("intelligence");
  const [chartMetric, setChartMetric] = useState<"pipelineK" | "meetings">("pipelineK");
  const [selectedAccountId, setSelectedAccountId] = useState<string>("northstar");
  const [selectedThreadId, setSelectedThreadId] = useState<string>("northstar");
  const [selectedSlotId, setSelectedSlotId] = useState<string>("tue-1");
  const [isDataBlurred, setIsDataBlurred] = useState(false);
  const [toastIdx, setToastIdx] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    const id = window.setInterval(() => {
      setToastIdx((prev) => (prev + 1) % NOTIFICATIONS_DEMO.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, []);

  const activeResearch =
    RESEARCH_ACCOUNTS.find((a) => a.id === selectedAccountId) ?? RESEARCH_ACCOUNTS[0];
  const activeThread =
    THREADS_DEMO.find((t) => t.id === selectedThreadId) ?? THREADS_DEMO[0];
  const activeSlot =
    WEEKLY_SLOTS_DEMO.find((s) => s.id === selectedSlotId) ?? WEEKLY_SLOTS_DEMO[1];

  return (
    <div className="w-full rounded-2xl border border-[rgba(148,163,184,0.18)] bg-[#080F1C]/95 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.92)] overflow-hidden text-left">
      {/* Top OS Bar */}
      <div className="px-4 sm:px-5 py-3 border-b border-[rgba(148,163,184,0.12)] bg-[#050912] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <ChroniqBrandLogo variant="symbol-svg" alt="" className="w-5 h-5 shrink-0" />
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-display text-sm font-semibold text-[#F5F7FA] tracking-tight whitespace-nowrap">
              Gravity OS
            </span>
            <span aria-hidden="true" className="text-[#69788E]">·</span>
            <span className="font-mono text-[11px] text-[#53A8FF] whitespace-nowrap">
              Interactive Preview · Demonstration Data
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setIsDataBlurred(!isDataBlurred)}
            className="px-2.5 py-1.5 rounded-lg bg-[#0D1523] border border-[rgba(148,163,184,0.16)] text-xs font-sans text-[#BFC9D8] hover:text-[#F5F7FA] hover:border-[#53A8FF]/40 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            title="Toggle demonstration privacy masking"
          >
            {isDataBlurred ? <EyeOff size={13} /> : <Eye size={13} />}
            <span className="font-mono text-[11px]">
              {isDataBlurred ? "Unmask" : "Privacy Mask"}
            </span>
          </button>

          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-400 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
            <CheckCircle2 size={12} />
            <span>System Healthy</span>
          </span>
        </div>
      </div>

      {/* Interactive Product Tabs */}
      {!compact && (
        <div
          role="tablist"
          aria-label="Gravity OS workspaces"
          className="px-4 sm:px-5 py-2.5 border-b border-[rgba(148,163,184,0.1)] bg-[#080F1C] flex items-center gap-1.5 overflow-x-auto"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer ${
                  isActive
                    ? "bg-[#0066FF] text-[#F5F7FA] shadow-[0_0_20px_-4px_rgba(0,102,255,0.65)]"
                    : "text-[#9CA9BC] hover:text-[#F5F7FA] hover:bg-[#111C2C]/70"
                }`}
              >
                <Icon size={13} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Workspace Body */}
      <div className="p-4 sm:p-6 space-y-5 bg-gradient-to-b from-[#080F1C] to-[#050912]">
        {/* Top Metrics Bar (Tabular Numerals, Sample Metrics Clearly Labeled) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="p-3.5 rounded-xl bg-[#0D1523] border border-[rgba(148,163,184,0.12)]">
            <div className="font-mono text-[11px] text-[#69788E]">Intent Signals (Demo)</div>
            <div className={`mt-1 font-display text-xl sm:text-2xl font-semibold text-[#F5F7FA] tabular-nums ${isDataBlurred ? "blur-sm select-none" : ""}`}>
              142
            </div>
            <div className="mt-1 font-mono text-[11px] text-[#53A8FF]">Prioritized accounts</div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#0D1523] border border-[rgba(148,163,184,0.12)]">
            <div className="font-mono text-[11px] text-[#69788E]">Active Dialogues (Demo)</div>
            <div className={`mt-1 font-display text-xl sm:text-2xl font-semibold text-[#F5F7FA] tabular-nums ${isDataBlurred ? "blur-sm select-none" : ""}`}>
              34
            </div>
            <div className="mt-1 font-mono text-[11px] text-[#53A8FF]">1-to-1 executive tone</div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#0D1523] border border-[rgba(148,163,184,0.12)]">
            <div className="font-mono text-[11px] text-[#69788E]">Meetings Confirmed (Demo)</div>
            <div className={`mt-1 font-display text-xl sm:text-2xl font-semibold text-[#F5F7FA] tabular-nums ${isDataBlurred ? "blur-sm select-none" : ""}`}>
              9
            </div>
            <div className="mt-1 font-mono text-[11px] text-emerald-400">This week queued</div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#0D1523] border border-[rgba(148,163,184,0.12)]">
            <div className="font-mono text-[11px] text-[#69788E]">Pipeline Model (Demo)</div>
            <div className={`mt-1 font-display text-xl sm:text-2xl font-semibold text-[#53A8FF] tabular-nums ${isDataBlurred ? "blur-sm select-none" : ""}`}>
              $145,000
            </div>
            <div className="mt-1 font-mono text-[11px] text-[#9CA9BC]">Illustrative curve</div>
          </div>
        </div>

        {/* Simulated Booking Notification Bar */}
        <div className="rounded-xl border border-[#53A8FF]/20 bg-[#050912]/90 px-3.5 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <CalendarCheck2 size={14} className="text-emerald-400 shrink-0" />
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={toastIdx}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className={`font-mono text-[11px] text-[#BFC9D8] truncate ${isDataBlurred ? "blur-[3px] select-none" : ""}`}
              >
                {NOTIFICATIONS_DEMO[toastIdx]}
              </motion.span>
            </AnimatePresence>
          </div>
          <span className="font-mono text-[10px] text-[#69788E] shrink-0 hidden sm:inline">
            Demonstration feed
          </span>
        </div>

        {/* Dynamic Tab Content */}
        <AnimatePresence mode="wait" initial={false}>
          {activeTab === "intelligence" && (
            <motion.div
              key="intelligence"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-4"
            >
              {/* Left: Recharts Revenue & Meeting Trend Area Chart */}
              <div className="lg:col-span-7 rounded-xl border border-[rgba(148,163,184,0.12)] bg-[#0D1523]/80 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="font-mono text-[11px] text-[#53A8FF]">
                      Revenue &amp; Meeting Trajectory (Demonstration Data)
                    </div>
                    <div className="text-xs text-[#9CA9BC]">
                      Illustrative 6-week outbound compounding curve
                    </div>
                  </div>
                  <div className="inline-flex rounded-lg border border-[rgba(148,163,184,0.14)] bg-[#050912] p-0.5 text-[11px] font-mono">
                    <button
                      type="button"
                      onClick={() => setChartMetric("pipelineK")}
                      className={`px-2.5 py-1 rounded-md cursor-pointer transition-colors ${
                        chartMetric === "pipelineK"
                          ? "bg-[#0066FF] text-[#F5F7FA]"
                          : "text-[#9CA9BC] hover:text-[#F5F7FA]"
                      }`}
                    >
                      Pipeline ($K)
                    </button>
                    <button
                      type="button"
                      onClick={() => setChartMetric("meetings")}
                      className={`px-2.5 py-1 rounded-md cursor-pointer transition-colors ${
                        chartMetric === "meetings"
                          ? "bg-[#0066FF] text-[#F5F7FA]"
                          : "text-[#9CA9BC] hover:text-[#F5F7FA]"
                      }`}
                    >
                      Meetings
                    </button>
                  </div>
                </div>

                <div className="w-full h-[185px]">
                  <ResponsiveContainer width="100%" height={185}>
                    <AreaChart
                      data={PIPELINE_SERIES_DEMO}
                      margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
                    >
                      <defs>
                        <linearGradient id="dashBlueFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#0066FF" stopOpacity={0.48} />
                          <stop offset="95%" stopColor="#0066FF" stopOpacity={0.02} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" />
                      <XAxis
                        dataKey="label"
                        tick={{ fill: "#69788E", fontSize: 11, fontFamily: "Geist Mono" }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        tick={{ fill: "#69788E", fontSize: 11, fontFamily: "Geist Mono" }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#050912",
                          border: "1px solid rgba(83,168,255,0.3)",
                          borderRadius: "10px",
                          fontSize: "12px",
                          color: "#F5F7FA",
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey={chartMetric}
                        name={chartMetric === "pipelineK" ? "Pipeline ($K Demo)" : "Qualified Meetings (Demo)"}
                        stroke="#53A8FF"
                        strokeWidth={2}
                        fill="url(#dashBlueFill)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Right: Visual Conversion Funnel + Top Signals */}
              <div className="lg:col-span-5 rounded-xl border border-[rgba(148,163,184,0.12)] bg-[#0D1523]/80 p-4 space-y-4">
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="text-[#53A8FF]">Outreach Funnel (Demo)</span>
                  <span className="text-[#69788E]">Sample cohort</span>
                </div>

                <div className="space-y-2.5">
                  {CONVERSION_FUNNEL_DEMO.map((row, idx) => (
                    <div key={row.stage} className="space-y-1">
                      <div className="flex justify-between text-[11px] font-mono">
                        <span className="text-[#BFC9D8]">{row.stage}</span>
                        <span className="text-[#F5F7FA] tabular-nums">{row.count}</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-[#050912] overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${row.pct}%`,
                            background:
                              idx === CONVERSION_FUNNEL_DEMO.length - 1
                                ? "#34D399"
                                : "linear-gradient(90deg, #0066FF 0%, #53A8FF 100%)",
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-[rgba(148,163,184,0.1)] space-y-1.5">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#69788E]">
                    <Activity size={11} className="text-[#53A8FF]" />
                    <span>RECENT SIGNAL STREAM (DEMO)</span>
                  </div>
                  {DEMO_SIGNALS.slice(0, maxFeedItems).map((item) => (
                    <div
                      key={item.account}
                      className="flex items-center justify-between gap-2 text-xs py-1"
                    >
                      <span className={`text-[#F5F7FA] truncate ${isDataBlurred ? "blur-[3px] select-none" : ""}`}>
                        {item.role} · {item.account}
                      </span>
                      <span className="font-mono text-[10px] text-[#53A8FF] shrink-0">
                        {item.priority}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "research" && (
            <motion.div
              key="research"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="rounded-xl border border-[rgba(148,163,184,0.12)] bg-[#0D1523]/80 p-4 sm:p-5 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[rgba(148,163,184,0.1)]">
                <div className="flex items-center gap-2">
                  {RESEARCH_ACCOUNTS.map((acc) => (
                    <button
                      key={acc.id}
                      type="button"
                      onClick={() => setSelectedAccountId(acc.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono cursor-pointer transition-colors ${
                        selectedAccountId === acc.id
                          ? "bg-[#0066FF] text-[#F5F7FA]"
                          : "bg-[#050912] text-[#9CA9BC] border border-[rgba(148,163,184,0.12)] hover:text-[#F5F7FA]"
                      }`}
                    >
                      {acc.name.split(" ")[0]}
                    </button>
                  ))}
                </div>
                <span className="font-mono text-[11px] text-[#53A8FF]">
                  ICP Score: {activeResearch.fitScore}/100 (Demo)
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                <div className="md:col-span-7 space-y-3">
                  <div className="font-mono text-[11px] text-[#69788E]">
                    {activeResearch.segment}
                  </div>
                  <h4 className={`font-display text-lg font-semibold text-[#F5F7FA] ${isDataBlurred ? "blur-[3px] select-none" : ""}`}>
                    {activeResearch.name}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#9CA9BC] leading-relaxed">
                    {activeResearch.summary}
                  </p>
                  <div className="rounded-lg border border-[rgba(148,163,184,0.12)] bg-[#050912] p-3.5 space-y-2">
                    <div className="font-mono text-[10px] text-[#69788E] uppercase">
                      Buying Committee Map (Demo)
                    </div>
                    {activeResearch.stakeholders.map((s) => (
                      <div key={s.role} className="flex items-center justify-between text-xs">
                        <span className="text-[#F5F7FA]">{s.role}</span>
                        <div className="flex items-center gap-3 font-mono text-[11px]">
                          <span className="text-[#9CA9BC]">{s.weight}</span>
                          <span className="text-[#53A8FF] tabular-nums">{s.score}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-5 rounded-lg border border-[rgba(148,163,184,0.12)] bg-[#050912] p-3.5 space-y-2">
                  <div className="font-mono text-[11px] text-[#53A8FF]">
                    Signal Attribution Weight (Demo)
                  </div>
                  <div className="w-full h-[165px]">
                    <ResponsiveContainer width="100%" height={165}>
                      <BarChart
                        data={activeResearch.attribution}
                        layout="vertical"
                        margin={{ top: 4, right: 12, left: 6, bottom: 0 }}
                      >
                        <XAxis type="number" hide />
                        <YAxis
                          type="category"
                          dataKey="channel"
                          width={96}
                          tick={{ fill: "#9CA9BC", fontSize: 10, fontFamily: "Geist Mono" }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "#080F1C",
                            border: "1px solid rgba(83,168,255,0.3)",
                            borderRadius: "8px",
                            fontSize: "11px",
                            color: "#F5F7FA",
                          }}
                        />
                        <Bar dataKey="weight" name="Attribution %" fill="#0066FF" radius={[0, 4, 4, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "conversations" && (
            <motion.div
              key="conversations"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="rounded-xl border border-[rgba(148,163,184,0.12)] bg-[#0D1523]/80 p-4 grid grid-cols-1 md:grid-cols-12 gap-4"
            >
              <div className="md:col-span-4 space-y-2">
                <div className="font-mono text-[10px] text-[#69788E] uppercase">
                  Sample Threads (Demo)
                </div>
                {THREADS_DEMO.map((thread) => (
                  <button
                    key={thread.id}
                    type="button"
                    onClick={() => setSelectedThreadId(thread.id)}
                    className={`w-full text-left p-3 rounded-lg border cursor-pointer transition-colors ${
                      selectedThreadId === thread.id
                        ? "bg-[#0066FF]/15 border-[#53A8FF]/50"
                        : "bg-[#050912] border-[rgba(148,163,184,0.12)] hover:border-[rgba(148,163,184,0.3)]"
                    }`}
                  >
                    <div className={`text-xs font-semibold text-[#F5F7FA] ${isDataBlurred ? "blur-[2px] select-none" : ""}`}>
                      {thread.person}
                    </div>
                    <div className="font-mono text-[10px] text-emerald-400 mt-1">
                      {thread.stage}
                    </div>
                  </button>
                ))}
              </div>

              <div className="md:col-span-8 space-y-2.5">
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="text-[#53A8FF] inline-flex items-center gap-1.5">
                    <Sparkles size={12} />
                    <span>Executive Dialogue · Demonstration</span>
                  </span>
                  <span className="text-[#69788E]">Within platform limits</span>
                </div>
                {activeThread.messages.map((msg, i) => (
                  <div
                    key={i}
                    className={`p-3 rounded-lg border space-y-1 ${
                      msg.inbound
                        ? "bg-[#0066FF]/10 border-[#53A8FF]/30 ml-0 sm:ml-6"
                        : "bg-[#050912]/90 border-[rgba(148,163,184,0.12)] mr-0 sm:mr-6"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                      <span className="text-[#F5F7FA] font-medium">{msg.sender}</span>
                      <span className="text-[#69788E]">{msg.meta}</span>
                    </div>
                    <p className={`text-xs text-[#BFC9D8] leading-relaxed ${isDataBlurred ? "blur-[2px] select-none" : ""}`}>
                      {msg.text}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "qualification" && (
            <motion.div
              key="qualification"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="rounded-xl border border-[rgba(148,163,184,0.12)] bg-[#0D1523]/80 p-4 space-y-3"
            >
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className="text-[#53A8FF]">Pre-Call Qualification Gate (Demo)</span>
                <span className="text-emerald-400">4 / 4 Safeguards Verified</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {DEMO_QUALIFICATION.map((q) => (
                  <div
                    key={q.criterion}
                    className="p-3.5 rounded-lg bg-[#050912] border border-[rgba(148,163,184,0.12)] space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-xs font-medium text-[#F5F7FA]">{q.criterion}</div>
                        <div className="font-mono text-[11px] text-[#9CA9BC] mt-0.5">{q.value}</div>
                      </div>
                      <span className="font-mono text-[11px] text-emerald-400 shrink-0">{q.status}</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#0D1523] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#0066FF] to-[#53A8FF]"
                        style={{ width: q.score }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "meetings" && (
            <motion.div
              key="meetings"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="rounded-xl border border-[rgba(148,163,184,0.12)] bg-[#0D1523]/80 p-4 grid grid-cols-1 lg:grid-cols-12 gap-4"
            >
              {/* Weekly Calendar Columns */}
              <div className="lg:col-span-8 space-y-2.5">
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="text-[#53A8FF]">Weekly Executive Calendar (Demo Schedule)</span>
                  <span className="text-[#69788E]">Click block to inspect brief</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {WEEKLY_SLOTS_DEMO.map((slot) => {
                    const isSelected = slot.id === activeSlot.id;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => setSelectedSlotId(slot.id)}
                        className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer space-y-1.5 ${
                          isSelected
                            ? "bg-[#0066FF]/20 border-[#53A8FF] shadow-[0_0_20px_-6px_rgba(0,102,255,0.6)]"
                            : "bg-[#050912] border-[rgba(148,163,184,0.12)] hover:border-[#53A8FF]/40"
                        }`}
                      >
                        <div className="flex items-center justify-between font-mono text-[10px]">
                          <span className="text-[#53A8FF] font-semibold">{slot.day}</span>
                          <span className="text-[#69788E] tabular-nums">{slot.time}</span>
                        </div>
                        <div className={`text-xs font-semibold text-[#F5F7FA] truncate ${isDataBlurred ? "blur-[3px] select-none" : ""}`}>
                          {slot.account}
                        </div>
                        <div className="font-mono text-[10px] text-emerald-400 truncate">
                          {slot.status}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Pre-Call Brief Inspector */}
              <div className="lg:col-span-4 rounded-xl border border-[#53A8FF]/25 bg-[#050912] p-3.5 space-y-2.5">
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="text-[#53A8FF]">PRE-CALL BRIEF · DEMO</span>
                  <span className="text-emerald-400">{activeSlot.status}</span>
                </div>
                <div className={`text-sm font-semibold text-[#F5F7FA] ${isDataBlurred ? "blur-[3px] select-none" : ""}`}>
                  {activeSlot.role} · {activeSlot.account}
                </div>
                <div className="font-mono text-[11px] text-[#9CA9BC]">
                  {activeSlot.day} at {activeSlot.time}
                </div>
                <div className="pt-2 border-t border-[rgba(148,163,184,0.1)] space-y-1 text-xs">
                  <div className="text-[#69788E] font-mono text-[10px]">DETECTED SIGNAL</div>
                  <div className="text-[#BFC9D8]">{activeSlot.signal}</div>
                  <div className="text-[#53A8FF] font-mono text-[11px] pt-1">{activeSlot.acv}</div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

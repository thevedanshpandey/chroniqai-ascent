import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceDot,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck2,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  Radar,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { LuxuryButton } from "@/components/ui/luxury-button";

gsap.registerPlugin(ScrollTrigger);

interface ProcessStep {
  id: "identify" | "attract" | "qualify" | "book" | "scale";
  num: string;
  label: string;
  stageHeading: string;
  title: string;
  desc: string;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "identify",
    num: "01",
    label: "Buyer Identified",
    stageHeading: "Stage 01 — Buyer Identified",
    title: "Identify right-fit buyers",
    desc: "We map your ideal customers and watch for real business events—sales hiring, leadership changes, and expansion—before reaching out.",
  },
  {
    id: "attract",
    num: "02",
    label: "Conversation Started",
    stageHeading: "Stage 02 — Conversation Started",
    title: "Start real conversations",
    desc: "We reach out across your founders' and trusted team members' profiles in natural, 1-to-1 language tailored to their priorities.",
  },
  {
    id: "qualify",
    num: "03",
    label: "Prospect Qualified",
    stageHeading: "Stage 03 — Prospect Qualified",
    title: "Qualify serious buyers",
    desc: "Every reply is handled quickly by our team and vetted against your ideal deal size, decision authority, and timeline before a call is offered.",
  },
  {
    id: "book",
    num: "04",
    label: "Meeting Booked",
    stageHeading: "Stage 04 — Meeting Booked",
    title: "Book calls onto your calendar",
    desc: "Qualified buyers choose a time on your calendar and arrive with a concise summary explaining who they are and why they booked.",
  },
  {
    id: "scale",
    num: "05",
    label: "Campaign Improved",
    stageHeading: "Stage 05 — Campaign Improved",
    title: "Refine messaging every week",
    desc: "We track reply quality, adjust outreach angles weekly, and maintain consistent monthly call volume.",
  },
];

const WEEKLY_SLOTS = [
  {
    id: "mon",
    day: "Mon",
    time: "09:30 AM",
    account: "Westgate IT Services",
    role: "VP of Operations",
    note: "Hiring 3 regional delivery leads; expanding enterprise pipeline",
  },
  {
    id: "tue",
    day: "Tue",
    time: "11:00 AM",
    account: "Bayside Logistics",
    role: "Managing Director",
    note: "Opened new Midwest freight corridor; seeking consistent B2B leads",
  },
  {
    id: "wed",
    day: "Wed",
    time: "02:00 PM",
    account: "Parkway Advisory",
    role: "Senior Partner",
    note: "Shifting away from unpredictable referral cycles",
  },
  {
    id: "thu",
    day: "Thu",
    time: "10:15 AM",
    account: "Glenview Software",
    role: "CRO",
    note: "Scaling commercial sales team across North America",
  },
];

const SCALE_CHART_DEMO = [
  { m: "Month 1", calls: 18 },
  { m: "Month 2", calls: 29 },
  { m: "Month 3", calls: 38 },
  { m: "Month 4", calls: 44 },
];

function SynchronizedStagePanel({ step }: { step: ProcessStep }) {
  const [selectedDay, setSelectedDay] = useState("mon");
  const activeSlot = WEEKLY_SLOTS.find((s) => s.id === selectedDay) ?? WEEKLY_SLOTS[0];

  return (
    <div className="rounded-2xl border border-[#24344B] bg-[#0C1320]/94 p-5 sm:p-6 shadow-[0_28px_68px_-18px_rgba(0,0,0,0.92)] h-auto lg:h-[368px] flex flex-col justify-between">
      {/* Synchronized Stage Panel Heading */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-[#1B2738]">
        <span className="font-display text-sm font-semibold text-[#4295FF]">
          {step.stageHeading}
        </span>
        <span className="font-sans text-xs text-[#8A99AD]">
          Demonstration Data
        </span>
      </div>

      {/* Synchronized Stage Body (Locked Height Prevents Layout Shift) */}
      <motion.div
        key={step.id}
        initial={{ opacity: 0.4, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className="flex-1 py-4 flex flex-col justify-center"
      >
        {step.id === "identify" && (
          <div className="space-y-3.5">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-2 font-medium text-[#F5F7FA]">
                <Radar size={15} className="text-[#4295FF]" />
                <span>Target Account &amp; Business Signal</span>
              </span>
              <span className="text-[#27D9A1] font-medium">Strong Timing Match</span>
            </div>

            <div className="rounded-xl border border-[#1B2738] bg-[#080D16] p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-display text-base font-semibold text-[#F5F7FA]">
                  VP of Operations · Westgate IT Services
                </span>
                <span className="font-sans text-xs text-[#4295FF]">Active Expansion</span>
              </div>
              <p className="font-sans text-xs sm:text-sm text-[#BFC9D8] leading-relaxed">
                <strong className="text-[#F5F7FA] font-medium">Signal detected:</strong> Hiring 3 regional delivery leads and launching managed B2B support—indicating capacity for new enterprise clients.
              </p>
              <div className="pt-2 border-t border-[#1B2738] text-xs text-[#8A99AD]">
                Why targeted: Matches ideal company size, B2B offer, and active growth stage.
              </div>
            </div>
          </div>
        )}

        {step.id === "attract" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-2 font-medium text-[#F5F7FA]">
                <MessageSquare size={15} className="text-[#4295FF]" />
                <span>Personalized Outreach &amp; Reply</span>
              </span>
              <span className="text-[#4295FF]">Sent from Founder Profile</span>
            </div>

            <div className="space-y-2.5">
              <div className="max-w-[92%] rounded-xl rounded-tl-sm bg-[#080D16] border border-[#1B2738] p-3.5 text-xs sm:text-sm text-[#BFC9D8] leading-relaxed">
                &ldquo;Noticed Westgate IT is adding regional delivery leads this quarter. How are you keeping enterprise sales calls arriving steadily without pulling senior partners into cold outreach?&rdquo;
              </div>

              <div className="max-w-[92%] ml-auto rounded-xl rounded-tr-sm bg-[#0066FF]/15 border border-[#4295FF]/45 p-3.5 text-xs sm:text-sm text-[#F5F7FA] leading-relaxed">
                &ldquo;Relevant timing—our delivery team has room for new accounts and referrals vary month to month. Open to talking Thursday.&rdquo;
              </div>
            </div>
          </div>
        )}

        {step.id === "qualify" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-2 font-medium text-[#F5F7FA]">
                <ShieldCheck size={15} className="text-[#4295FF]" />
                <span>Qualification Checks Completed</span>
              </span>
              <span className="text-[#27D9A1] font-medium">Ready to Schedule</span>
            </div>

            <div className="divide-y divide-[#1B2738] border-y border-[#1B2738]">
              {[
                { k: "Decision-Making Authority", v: "VP of Operations directly oversees vendor selection" },
                { k: "Relevant Business Need", v: "Confirmed goal to add steady enterprise conversations" },
                { k: "Ideal Deal Size Fit", v: "Budget aligns with target client retainer range" },
              ].map((item) => (
                <div key={item.k} className="py-2.5 flex items-center justify-between gap-4">
                  <div>
                    <div className="font-display text-sm font-medium text-[#F5F7FA]">{item.k}</div>
                    <div className="font-sans text-xs text-[#A0AEC0] mt-0.5">{item.v}</div>
                  </div>
                  <CheckCircle2 size={16} className="text-[#27D9A1] shrink-0" />
                </div>
              ))}
            </div>
          </div>
        )}

        {step.id === "book" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#F5F7FA] font-medium">
                Confirmed Calendar Bookings
              </span>
              <span className="text-[#27D9A1] inline-flex items-center gap-1.5 font-medium">
                <CalendarCheck2 size={14} />
                <span>Meeting Placed on Calendar</span>
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {WEEKLY_SLOTS.map((slot) => {
                const active = slot.id === selectedDay;
                return (
                  <button
                    key={slot.id}
                    type="button"
                    onClick={() => setSelectedDay(slot.id)}
                    className={`min-h-[44px] p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      active
                        ? "bg-[#0066FF]/18 border-[#4295FF]"
                        : "bg-[#080D16] border-[#1B2738] hover:border-[#4295FF]/40"
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[10px]">
                      <span className="text-[#4295FF] font-semibold">{slot.day}</span>
                      <span className="text-[#8A99AD] tabular-nums">{slot.time.split(" ")[0]}</span>
                    </div>
                    <div className="font-sans text-xs font-medium text-[#F5F7FA] truncate mt-1">
                      {slot.account}
                    </div>
                    <div className="inline-flex items-center gap-1 text-[10px] text-[#27D9A1] mt-1">
                      <Check size={10} />
                      <span>Booked</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl border border-[#4295FF]/35 bg-[#05080F] px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="font-display text-xs sm:text-sm font-semibold text-[#F5F7FA]">
                  {activeSlot.role} · {activeSlot.account}
                </div>
                <div className="font-sans text-xs text-[#A0AEC0]">
                  {activeSlot.note}
                </div>
              </div>
              <div className="font-mono text-xs text-[#4295FF] shrink-0 tabular-nums">
                {activeSlot.day} · {activeSlot.time}
              </div>
            </div>
          </div>
        )}

        {step.id === "scale" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-2 font-medium text-[#F5F7FA]">
                <TrendingUp size={15} className="text-[#4295FF]" />
                <span>Weekly Angle Testing &amp; Feedback</span>
              </span>
              <span className="font-mono text-[#4295FF]">30–40+ Calls / Mo Target</span>
            </div>

            <div className="w-full h-[175px]">
              <ResponsiveContainer width="100%" height={175}>
                <AreaChart data={SCALE_CHART_DEMO} margin={{ top: 10, right: 14, left: -18, bottom: 0 }}>
                  <defs>
                    <linearGradient id="processScaleFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0066FF" stopOpacity={0.45} />
                      <stop offset="95%" stopColor="#0066FF" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" vertical={false} />
                  <XAxis dataKey="m" tick={{ fill: "#A0AEC0", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#8A99AD", fontSize: 11, fontFamily: "Geist Mono" }} axisLine={false} tickLine={false} />
                  <Tooltip
                    allowEscapeViewBox={{ x: false, y: false }}
                    wrapperStyle={{ zIndex: 20 }}
                    contentStyle={{
                      backgroundColor: "#05080F",
                      border: "1px solid #1B2738",
                      borderRadius: "8px",
                      fontSize: "12px",
                      color: "#F5F7FA",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="calls"
                    name="Qualified Calls (Demo)"
                    stroke="#4295FF"
                    strokeWidth={2.5}
                    fill="url(#processScaleFill)"
                  />
                  <ReferenceDot x="Month 4" y={44} r={5} fill="#27D9A1" stroke="#0C1320" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </motion.div>

      {/* Bottom Synchronization Summary */}
      <div className="pt-3 border-t border-[#1B2738] flex items-center justify-between text-xs text-[#8A99AD]">
        <span>You focus on closing. We handle the acquisition steps.</span>
        <span className="font-mono text-[#4295FF] tabular-nums">
          {step.num} / 05
        </span>
      </div>
    </div>
  );
}

interface ScrollDrivenGravityProcessProps {
  onOpenAudit?: () => void;
}

export function ScrollDrivenGravityProcess({
  onOpenAudit: _onOpenAudit,
}: ScrollDrivenGravityProcessProps) {
  const pinnedContainerRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const lastIdxRef = useRef(0);

  const setupScrollPin = useCallback(() => {
    if (triggerRef.current) {
      triggerRef.current.kill();
      triggerRef.current = null;
    }

    const mm = gsap.matchMedia();
    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const el = pinnedContainerRef.current;
        if (!el) return;

        const navOffset = 82;
        const availableHeight = window.innerHeight - navOffset - 16;
        const blockHeight = el.getBoundingClientRect().height;
        if (blockHeight > availableHeight) {
          return;
        }

        const pinDistance = Math.round(
          Math.max(580, Math.min(820, window.innerHeight * 0.88))
        );

        const st = ScrollTrigger.create({
          trigger: el,
          start: `top ${navOffset}px`,
          end: `+=${pinDistance}`,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            const desired = Math.min(4, Math.max(0, Math.floor(p * 5)));
            if (desired !== lastIdxRef.current) {
              lastIdxRef.current = desired;
              setActiveIndex(desired);
            }
          },
        });

        triggerRef.current = st;
        ScrollTrigger.refresh();

        return () => {
          st.kill();
          if (triggerRef.current === st) {
            triggerRef.current = null;
          }
        };
      }
    );

    return () => mm.revert();
  }, []);

  useLayoutEffect(() => {
    const cleanupMm = setupScrollPin();

    let resizeTimer = 0;
    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 150);
    };

    window.addEventListener("resize", handleResize, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
      });
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      window.clearTimeout(resizeTimer);
      cleanupMm();
    };
  }, [setupScrollPin]);

  const handleSelectStep = (idx: number) => {
    const clamped = Math.max(0, Math.min(PROCESS_STEPS.length - 1, idx));
    lastIdxRef.current = clamped;
    setActiveIndex(clamped);

    const st = triggerRef.current;
    if (st) {
      const targetProgress = (clamped + 0.5) / PROCESS_STEPS.length;
      const targetScroll = st.start + (st.end - st.start) * targetProgress;
      const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number) => void } }).__lenis;
      if (lenis) {
        lenis.scrollTo(targetScroll);
      } else {
        window.scrollTo({ top: targetScroll, behavior: "smooth" });
      }
    }
  };

  const currentStep = PROCESS_STEPS[activeIndex];

  return (
    <section
      id="process"
      className="relative bg-[#080D16] border-y border-[#1B2738] py-12 sm:py-18 text-left scroll-mt-24 overflow-x-clip"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-8%] top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(0,102,255,0.13),transparent_68%)]"
      />

      {/* Compact Measured Pinned Container (Fits cleanly inside 1366x768, 1440x900, 1920x1080) */}
      <div
        ref={pinnedContainerRef}
        className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10 space-y-5"
      >
        {/* Compact Header & Active Stage Readout */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
          <div className="space-y-1.5 max-w-2xl">
            <div className="font-sans text-xs font-medium tracking-[0.04em] text-[#4295FF]">
              How Gravity Works
            </div>
            <h2
              className="font-display font-semibold tracking-[-0.025em] leading-[1.1] text-[#F5F7FA] [text-wrap:balance]"
              style={{ fontSize: "clamp(1.7rem, 3.1vw, 2.75rem)" }}
            >
              From first signal to booked sales call.
            </h2>
          </div>

          <div className="font-mono text-xs text-[#F5F7FA] tabular-nums shrink-0">
            Step 0{activeIndex + 1} of 05 · <span className="text-[#4295FF]">{currentStep.label}</span>
          </div>
        </div>

        {/* Single Unified 5-Segment Interactive Progress Bar */}
        <div className="grid grid-cols-5 gap-2">
          {PROCESS_STEPS.map((step, idx) => (
            <button
              key={step.num}
              type="button"
              onClick={() => handleSelectStep(idx)}
              aria-label={`Select step ${step.num}: ${step.label}`}
              className="py-1 text-left cursor-pointer group"
            >
              <div
                className={`h-1 rounded-full transition-all duration-200 ${
                  idx < activeIndex
                    ? "bg-[#4295FF]"
                    : idx === activeIndex
                      ? "bg-[#0066FF] shadow-[0_0_12px_rgba(0,102,255,0.75)]"
                      : "bg-[#1B2738] group-hover:bg-[#8A99AD]"
                }`}
              />
            </button>
          ))}
        </div>

        {/* Desktop Compact Split: All 5 Steps Visible + Synchronized Stage */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-0.5">
            {PROCESS_STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;
              const isCompleted = idx < activeIndex;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => handleSelectStep(idx)}
                  className={`w-full text-left py-2.5 px-3 transition-colors cursor-pointer flex items-start gap-3 border-b border-[#1B2738]/75 rounded-lg ${
                    isActive
                      ? "bg-[#0C1320]/85 opacity-100"
                      : "opacity-85 hover:opacity-100 hover:bg-[#0C1320]/35"
                  }`}
                >
                  <span
                    className={`font-mono text-xs font-semibold pt-0.5 tabular-nums shrink-0 ${
                      isActive
                        ? "text-[#4295FF]"
                        : isCompleted
                          ? "text-[#27D9A1]"
                          : "text-[#8A99AD]"
                    }`}
                  >
                    {step.num}
                  </span>
                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className={`font-display text-base font-semibold transition-colors ${
                          isActive ? "text-[#F5F7FA]" : "text-[#BFC9D8]"
                        }`}
                      >
                        {step.label}
                      </h3>
                      {isCompleted && (
                        <CheckCircle2 size={14} className="text-[#27D9A1] shrink-0" />
                      )}
                    </div>
                    {isActive && (
                      <p className="font-sans text-xs sm:text-sm text-[#BFC9D8] leading-relaxed">
                        {step.desc}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <SynchronizedStagePanel step={currentStep} />
          </div>
        </div>

        {/* Mobile Interactive Selector (Zero Desktop Pinning) */}
        <div className="lg:hidden space-y-4">
          <div
            role="tablist"
            aria-label="Gravity 5-stage process"
            className="grid grid-cols-5 gap-1.5"
          >
            {PROCESS_STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={step.num}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectStep(idx)}
                  className={`min-h-[44px] py-2 px-1 rounded-xl border text-center transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#0066FF] border-[#4295FF] text-[#F5F7FA]"
                      : "bg-[#0C1320] border-[#1B2738] text-[#BFC9D8]"
                  }`}
                >
                  <div className="font-mono text-[11px] tabular-nums">{step.num}</div>
                  <div className="font-sans text-[11px] font-medium truncate">
                    {step.label.split(" ")[0]}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-xl font-semibold text-[#F5F7FA]">
              {currentStep.title}
            </h3>
            <p className="font-sans text-[15px] text-[#BFC9D8] leading-relaxed">
              {currentStep.desc}
            </p>
            <SynchronizedStagePanel step={currentStep} />
            <div className="pt-1 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => handleSelectStep(Math.max(0, activeIndex - 1))}
                disabled={activeIndex === 0}
                className="min-h-[44px] px-4 py-2 rounded-lg border border-[#1B2738] bg-[#0C1320] font-sans text-sm font-medium text-[#F5F7FA] disabled:opacity-40 inline-flex items-center gap-1 cursor-pointer"
              >
                <ChevronLeft size={15} />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={() => handleSelectStep(Math.min(4, activeIndex + 1))}
                disabled={activeIndex === 4}
                className="min-h-[44px] px-4 py-2 rounded-lg border border-[#1B2738] bg-[#0C1320] font-sans text-sm font-medium text-[#F5F7FA] disabled:opacity-40 inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Alignment Bar Outside Pinned Zone so Pinned Block Remains Compact */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10 pt-8 mt-6 border-t border-[#1B2738] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p className="font-sans text-sm text-[#BFC9D8]">
          Want to see how Gravity fits your team? Explore the full system breakdown.
        </p>

        <Link to="/gravity" className="w-full sm:w-auto shrink-0">
          <LuxuryButton variant="outline" size="default" className="w-full sm:w-auto">
            <span>Explore Gravity</span>
            <ArrowUpRight size={15} />
          </LuxuryButton>
        </Link>
      </div>
    </section>
  );
}

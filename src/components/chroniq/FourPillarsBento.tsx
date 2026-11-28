import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { CalendarCheck2, Check, CheckCircle2, UserCheck } from "lucide-react";

const BUYER_SIGNALS = [
  { id: "hiring", label: "Leadership hiring", xPct: 33, yPct: 30 },
  { id: "expansion", label: "Business expansion", xPct: 73, yPct: 40 },
  { id: "market", label: "New market entry", xPct: 35, yPct: 72 },
];

const QUALIFICATION_CHECKS = [
  "Decision authority",
  "Business relevance",
  "Offer alignment",
];

const MOBILE_PILLAR_TABS = [
  { num: "01", short: "Timing", label: "Buyer Timing" },
  { num: "02", short: "Research", label: "Prospect Research" },
  { num: "03", short: "Voice", label: "Founder Voice" },
  { num: "04", short: "Delivery", label: "Meeting Delivery" },
] as const;

interface BuyerTimingRadarProps {
  activeSignalIdx: number;
  onSelectSignal: (idx: number) => void;
  reducedMotion: boolean;
  isVisible: boolean;
  sizeClass?: string;
}

function BuyerTimingRadar({
  activeSignalIdx,
  onSelectSignal,
  reducedMotion,
  isVisible,
  sizeClass = "w-[180px] h-[180px] sm:w-[200px] sm:h-[200px]",
}: BuyerTimingRadarProps) {
  return (
    <div
      aria-label="Buyer timing radar illustration"
      className={`relative ${sizeClass} rounded-full border border-[#1B2738] bg-[#05080F] overflow-hidden shrink-0 mx-auto`}
    >
      {/* Subtle Ambient Core Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,102,255,0.2)_0%,rgba(5,8,15,0)_72%)]"
      />

      {/* Concentric Rings */}
      <div
        aria-hidden="true"
        className="absolute inset-[16%] rounded-full border border-dashed border-[#94A3B8]/15"
      />
      <div
        aria-hidden="true"
        className="absolute inset-[34%] rounded-full border border-dashed border-[#94A3B8]/18"
      />
      <div
        aria-hidden="true"
        className="absolute inset-[4px] rounded-full border border-[#4295FF]/15"
      />

      {/* Crosshair Grid Lines */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-[#94A3B8]/10"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-0 right-0 h-px -translate-y-1/2 bg-[#94A3B8]/10"
      />

      {/* True Centered Conic-Gradient Radar Sweep */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 rounded-full will-change-transform"
        style={{
          background:
            "conic-gradient(from 0deg at 50% 50%, rgba(66,149,255,0) 0deg, rgba(66,149,255,0) 275deg, rgba(66,149,255,0.22) 345deg, rgba(66,149,255,0.52) 360deg)",
        }}
        animate={
          !reducedMotion && isVisible
            ? { rotate: 360 }
            : { rotate: 0 }
        }
        transition={{
          repeat: Infinity,
          duration: 5.5,
          ease: "linear",
        }}
      >
        {/* Leading Sweep Beam Line from Exact Center to Top Edge */}
        <div className="absolute left-1/2 top-0 h-1/2 w-[1.5px] -translate-x-1/2 bg-gradient-to-t from-[#4295FF] via-[#4295FF]/85 to-transparent" />
      </motion.div>

      {/* Emitter Center Point */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 w-2.5 h-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#4295FF] shadow-[0_0_12px_rgba(66,149,255,0.9)] z-10"
      />

      {/* Interactive Buyer Signal Target Blips */}
      {BUYER_SIGNALS.map((sig, idx) => {
        const active = idx === activeSignalIdx;
        return (
          <button
            key={sig.id}
            type="button"
            onClick={() => onSelectSignal(idx)}
            aria-label={`Inspect ${sig.label} signal`}
            style={{ left: `${sig.xPct}%`, top: `${sig.yPct}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 p-2.5 cursor-pointer z-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#27D9A1] rounded-full"
          >
            <span className="relative flex items-center justify-center">
              {active && !reducedMotion && isVisible && (
                <motion.span
                  aria-hidden="true"
                  animate={{ scale: [1, 2.2], opacity: [0.65, 0] }}
                  transition={{ repeat: Infinity, duration: 1.8, ease: "easeOut" }}
                  className="absolute w-3.5 h-3.5 rounded-full bg-[#27D9A1]/45"
                />
              )}
              <span
                className={`block rounded-full transition-all duration-200 ${
                  active
                    ? "w-3 h-3 bg-[#27D9A1] ring-4 ring-[#27D9A1]/20 shadow-[0_0_12px_rgba(39,217,161,0.9)]"
                    : "w-2 h-2 bg-[#4295FF]/85 hover:bg-[#F5F7FA]"
                }`}
              />
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function FourPillarsBento() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Mobile single-screen pillar tab state
  const [mobileTabIdx, setMobileTabIdx] = useState(0);

  // Pillar 01 — Rotating / interactive buyer signal
  const [activeSignalIdx, setActiveSignalIdx] = useState(0);
  const [signalHoverPaused, setSignalHoverPaused] = useState(false);

  // Pillar 02 — Sequential checkmark reveal
  const [checksShown, setChecksShown] = useState(0);

  // Pillar 03 — Conversation sequence ("typing" | "replied")
  const [chatPhase, setChatPhase] = useState<"typing" | "replied">("typing");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReducedMotion(reduced);
    if (reduced) {
      setInView(true);
      setChecksShown(3);
      setChatPhase("replied");
      return;
    }

    const el = sectionRef.current;
    if (!el) return;

    const enterObs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          enterObs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    enterObs.observe(el);

    const visObs = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    visObs.observe(el);

    return () => {
      enterObs.disconnect();
      visObs.disconnect();
    };
  }, []);

  // Pillar 01: Highlight one buyer signal at a time when visible
  useEffect(() => {
    if (reducedMotion || !isVisible || signalHoverPaused) return;
    const id = window.setInterval(() => {
      setActiveSignalIdx((prev) => (prev + 1) % BUYER_SIGNALS.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [reducedMotion, isVisible, signalHoverPaused]);

  // Pillar 02: Reveal qualification checkmarks sequentially on viewport entry
  useEffect(() => {
    if (reducedMotion || !inView) return;
    const timers = [
      window.setTimeout(() => setChecksShown(1), 220),
      window.setTimeout(() => setChecksShown(2), 620),
      window.setTimeout(() => setChecksShown(3), 1020),
    ];
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [inView, reducedMotion]);

  // Pillar 03: Natural typing indicator -> positive prospect reply cycle when visible
  useEffect(() => {
    if (reducedMotion || !inView || !isVisible) return;

    let innerTimer = 0;
    const runCycle = () => {
      setChatPhase("typing");
      innerTimer = window.setTimeout(() => {
        setChatPhase("replied");
      }, 1500);
    };

    runCycle();
    const interval = window.setInterval(runCycle, 6500);
    return () => {
      window.clearTimeout(innerTimer);
      window.clearInterval(interval);
    };
  }, [inView, isVisible, reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="pillars"
      className="relative py-10 sm:py-24 lg:py-28 bg-[#080D16] border-y border-[#1B2738] text-left scroll-mt-24 overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl space-y-6 sm:space-y-14">
        {/* Section Header */}
        <div className="max-w-3xl space-y-2.5 sm:space-y-3">
          <h2
            className="font-display font-semibold tracking-[-0.025em] leading-[1.1] text-[#F5F7FA] [text-wrap:balance]"
            style={{ fontSize: "clamp(1.65rem, 3.5vw, 3.15rem)" }}
          >
            Four pillars. One predictable pipeline.
          </h2>
          <p className="font-sans text-[15px] sm:text-lg text-[#BFC9D8] leading-relaxed">
            Everything between finding your ideal buyer and booking the call—handled by our team.
          </p>
        </div>

        {/* MOBILE COMPACT 1-SCREEN INTERACTIVE PILLAR VIEW */}
        <div className="lg:hidden space-y-4">
          <div
            role="tablist"
            aria-label="Gravity four pillars"
            className="grid grid-cols-4 gap-1.5"
          >
            {MOBILE_PILLAR_TABS.map((tab, idx) => {
              const active = idx === mobileTabIdx;
              return (
                <button
                  key={tab.num}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMobileTabIdx(idx)}
                  className={`min-h-[46px] py-2 px-1.5 rounded-xl border text-center transition-colors cursor-pointer ${
                    active
                      ? "bg-[#0066FF] border-[#4295FF] text-[#F5F7FA]"
                      : "bg-[#0C1320] border-[#1B2738] text-[#BFC9D8]"
                  }`}
                >
                  <div className="font-mono text-[10px] opacity-85 tabular-nums">{tab.num}</div>
                  <div className="font-sans text-xs font-medium truncate">{tab.short}</div>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-[#1B2738] bg-[#0C1320]/90 p-5 space-y-4">
            {mobileTabIdx === 0 && (
              <>
                <div className="space-y-1.5">
                  <div className="font-mono text-xs text-[#4295FF]">01 · Buyer Timing</div>
                  <h3 className="font-display text-xl font-semibold text-[#F5F7FA]">
                    Find buyers at the right time.
                  </h3>
                  <p className="font-sans text-sm text-[#BFC9D8]">
                    We identify companies showing real growth and buying signals.
                  </p>
                </div>

                <div className="flex flex-col items-center gap-4 pt-1">
                  <BuyerTimingRadar
                    activeSignalIdx={activeSignalIdx}
                    onSelectSignal={setActiveSignalIdx}
                    reducedMotion={reducedMotion}
                    isVisible={isVisible}
                    sizeClass="w-[154px] h-[154px]"
                  />

                  <div className="w-full grid grid-cols-1 gap-2">
                    {BUYER_SIGNALS.map((sig, idx) => {
                      const active = idx === activeSignalIdx;
                      return (
                        <button
                          key={sig.id}
                          type="button"
                          onClick={() => setActiveSignalIdx(idx)}
                          className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border text-left flex items-center justify-between gap-2 transition-colors ${
                            active
                              ? "bg-[#05080F] border-[#27D9A1]/50 text-[#F5F7FA]"
                              : "bg-[#080D16]/75 border-[#1B2738] text-[#A0AEC0]"
                          }`}
                        >
                          <span className="font-display text-sm font-medium">{sig.label}</span>
                          {active && (
                            <span className="text-xs font-medium text-[#27D9A1]">Detected</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            {mobileTabIdx === 1 && (
              <>
                <div className="space-y-1.5">
                  <div className="font-mono text-xs text-[#4295FF]">02 · Prospect Research</div>
                  <h3 className="font-display text-xl font-semibold text-[#F5F7FA]">
                    Reach the right decision-makers.
                  </h3>
                  <p className="font-sans text-sm text-[#BFC9D8]">
                    Every prospect is researched before a conversation begins.
                  </p>
                </div>

                <div className="rounded-xl border border-[#1B2738] bg-[#05080F] p-4 space-y-3.5">
                  <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#1B2738]">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-[#0066FF]/14 border border-[#4295FF]/30 flex items-center justify-center text-[#4295FF] shrink-0">
                        <UserCheck size={17} />
                      </div>
                      <div className="min-w-0">
                        <div className="font-display text-sm font-semibold text-[#F5F7FA] truncate">
                          VP of Growth
                        </div>
                        <div className="font-sans text-xs text-[#8A99AD] truncate">
                          B2B Advisory Firm
                        </div>
                      </div>
                    </div>
                    <span className="font-sans text-[11px] text-[#8A99AD] shrink-0">Demo</span>
                  </div>

                  <div className="space-y-2">
                    {QUALIFICATION_CHECKS.map((checkLabel) => (
                      <div
                        key={checkLabel}
                        className="flex items-center justify-between gap-3 py-1 text-sm"
                      >
                        <span className="font-sans text-[#F5F7FA]">{checkLabel}</span>
                        <CheckCircle2 size={16} className="text-[#27D9A1] shrink-0" />
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {mobileTabIdx === 2 && (
              <>
                <div className="space-y-1.5">
                  <div className="font-mono text-xs text-[#4295FF]">03 · Founder Voice</div>
                  <h3 className="font-display text-xl font-semibold text-[#F5F7FA]">
                    Start conversations, not pitches.
                  </h3>
                  <p className="font-sans text-sm text-[#BFC9D8]">
                    Personal outreach written in your voice, backed by human follow-up.
                  </p>
                </div>

                <div className="rounded-xl border border-[#1B2738] bg-[#05080F] p-4 space-y-3">
                  <div className="flex items-center justify-between text-[11px] text-[#8A99AD]">
                    <span>Founder Profile Outreach</span>
                    <span>Demo</span>
                  </div>
                  <div className="rounded-xl rounded-tl-sm border border-[#1B2738] bg-[#090F1B] p-3 text-xs text-[#BFC9D8] leading-relaxed">
                    &ldquo;Noticed your firm brought on two senior partners this quarter. How are you keeping new client calls arriving steadily outside referrals?&rdquo;
                  </div>
                  <div className="rounded-xl rounded-tr-sm border border-[#4295FF]/40 bg-[#0066FF]/12 p-3 text-xs text-[#F5F7FA] leading-relaxed space-y-1.5">
                    <p>
                      &ldquo;Good timing—our pipeline is still mostly word of mouth. Open to a brief conversation Thursday.&rdquo;
                    </p>
                    <div className="flex items-center justify-end gap-1 text-[11px] font-medium text-[#27D9A1]">
                      <CheckCircle2 size={12} />
                      <span>Positive Reply</span>
                    </div>
                  </div>
                </div>
              </>
            )}

            {mobileTabIdx === 3 && (
              <>
                <div className="space-y-1.5">
                  <div className="font-mono text-xs text-[#4295FF]">04 · Meeting Delivery</div>
                  <h3 className="font-display text-xl font-semibold text-[#F5F7FA]">
                    Qualified meetings. Straight to your calendar.
                  </h3>
                  <p className="font-sans text-sm text-[#BFC9D8]">
                    You focus on closing. We handle everything before the call.
                  </p>
                </div>

                <div className="rounded-xl border border-[#27D9A1]/40 bg-[#05080F] p-4 space-y-3">
                  <div className="flex items-center gap-3.5">
                    <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-[#27D9A1]/12 border border-[#27D9A1]/40 text-[#27D9A1] shrink-0">
                      <CalendarCheck2 size={19} />
                    </div>
                    <div>
                      <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#27D9A1]">
                        <Check size={13} />
                        <span>Meeting confirmed</span>
                      </div>
                      <div className="font-display text-base font-semibold text-[#F5F7FA]">
                        Qualified decision-maker
                      </div>
                    </div>
                  </div>
                  <div className="pt-3 border-t border-[#1B2738] flex items-center justify-between text-xs">
                    <span className="text-[#8A99AD]">Calendar brief attached</span>
                    <span className="font-mono font-semibold text-[#27D9A1] tabular-nums">
                      Thu · 11:15 AM
                    </span>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* DESKTOP SPACIOUS 2x2 GRID (Uncongested Linear/Stripe Rhythm) */}
        <div className="hidden lg:grid lg:grid-cols-2 gap-7 xl:gap-8 items-stretch">
          {/* PILLAR 01: Buyer Timing */}
          <div
            onMouseEnter={() => setSignalHoverPaused(true)}
            onMouseLeave={() => setSignalHoverPaused(false)}
            className="rounded-2xl border border-[#1B2738] bg-[#0C1320]/85 p-8 xl:p-9 flex flex-col justify-between gap-8 hover:border-[#4295FF]/35 transition-colors"
          >
            <div className="space-y-2.5 max-w-lg">
              <div className="font-mono text-xs text-[#4295FF]">01 · Buyer Timing</div>
              <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
                Find buyers at the right time.
              </h3>
              <p className="font-sans text-[15px] text-[#BFC9D8] leading-relaxed">
                We identify companies showing real growth and buying signals before outreach begins.
              </p>
            </div>

            <div className="flex items-center gap-7">
              <BuyerTimingRadar
                activeSignalIdx={activeSignalIdx}
                onSelectSignal={setActiveSignalIdx}
                reducedMotion={reducedMotion}
                isVisible={isVisible}
                sizeClass="w-[196px] h-[196px]"
              />

              <div className="flex-1 space-y-3">
                {BUYER_SIGNALS.map((sig, idx) => {
                  const active = idx === activeSignalIdx;
                  return (
                    <button
                      key={sig.id}
                      type="button"
                      onClick={() => setActiveSignalIdx(idx)}
                      className={`w-full min-h-[48px] text-left px-4 py-3 rounded-xl border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                        active
                          ? "bg-[#05080F] border-[#27D9A1]/50 text-[#F5F7FA]"
                          : "bg-[#080D16]/75 border-[#1B2738] text-[#A0AEC0] hover:text-[#F5F7FA]"
                      }`}
                    >
                      <span className="font-display text-sm font-medium">
                        {sig.label}
                      </span>
                      <span
                        className={`text-xs font-medium transition-opacity ${
                          active ? "text-[#27D9A1] opacity-100" : "opacity-0"
                        }`}
                      >
                        Detected
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* PILLAR 02: Prospect Research */}
          <div className="rounded-2xl border border-[#1B2738] bg-[#0C1320]/85 p-8 xl:p-9 flex flex-col justify-between gap-8 hover:border-[#4295FF]/35 transition-colors">
            <div className="space-y-2.5 max-w-lg">
              <div className="font-mono text-xs text-[#4295FF]">02 · Prospect Research</div>
              <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
                Reach the right decision-makers.
              </h3>
              <p className="font-sans text-[15px] text-[#BFC9D8] leading-relaxed">
                Every prospect is researched and vetted against your offer before a conversation starts.
              </p>
            </div>

            <div className="rounded-xl border border-[#1B2738] bg-[#05080F] p-6 space-y-4">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#1B2738]">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[#0066FF]/14 border border-[#4295FF]/30 flex items-center justify-center text-[#4295FF] shrink-0">
                    <UserCheck size={18} />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display text-base font-semibold text-[#F5F7FA] truncate">
                      VP of Growth
                    </div>
                    <div className="font-sans text-xs text-[#8A99AD] truncate">
                      B2B Advisory Firm
                    </div>
                  </div>
                </div>
                <span className="font-sans text-xs text-[#8A99AD] shrink-0">
                  Demonstration Data
                </span>
              </div>

              <div className="space-y-3">
                {QUALIFICATION_CHECKS.map((checkLabel, idx) => {
                  const revealed = checksShown >= idx + 1;
                  return (
                    <div
                      key={checkLabel}
                      className="flex items-center justify-between gap-3 py-1 text-[15px]"
                    >
                      <span
                        className={`font-sans transition-colors duration-300 ${
                          revealed ? "text-[#F5F7FA]" : "text-[#64748B]"
                        }`}
                      >
                        {checkLabel}
                      </span>
                      <motion.span
                        initial={reducedMotion ? false : { scale: 0.6, opacity: 0.25 }}
                        animate={
                          revealed
                            ? { scale: 1, opacity: 1 }
                            : { scale: 0.6, opacity: 0.25 }
                        }
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <CheckCircle2
                          size={17}
                          className={revealed ? "text-[#27D9A1]" : "text-[#2A3950]"}
                        />
                      </motion.span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* PILLAR 03: Founder Voice */}
          <div className="rounded-2xl border border-[#1B2738] bg-[#0C1320]/85 p-8 xl:p-9 flex flex-col justify-between gap-8 hover:border-[#4295FF]/35 transition-colors">
            <div className="space-y-2.5 max-w-lg">
              <div className="font-mono text-xs text-[#4295FF]">03 · Founder Voice</div>
              <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
                Start conversations, not pitches.
              </h3>
              <p className="font-sans text-[15px] text-[#BFC9D8] leading-relaxed">
                Personal outreach written in your voice, backed by dedicated human follow-up.
              </p>
            </div>

            <div className="rounded-xl border border-[#1B2738] bg-[#05080F] p-6 space-y-3.5">
              <div className="flex items-center justify-between text-xs text-[#8A99AD]">
                <span>Founder Profile Outreach</span>
                <span>Demonstration Data</span>
              </div>

              <div className="rounded-xl rounded-tl-sm border border-[#1B2738] bg-[#090F1B] p-4 text-sm text-[#BFC9D8] leading-relaxed">
                &ldquo;Noticed your firm brought on two senior partners this quarter. How are you keeping new client calls arriving steadily outside referrals?&rdquo;
              </div>

              <div className="min-h-[96px] flex items-center justify-end">
                {chatPhase === "typing" ? (
                  <div
                    aria-label="Prospect typing reply"
                    className="ml-8 rounded-xl rounded-tr-sm border border-[#1B2738] bg-[#090F1B] px-4 py-3 inline-flex items-center gap-1.5"
                  >
                    {[0, 1, 2].map((dot) => (
                      <motion.span
                        key={dot}
                        animate={
                          !reducedMotion && isVisible
                            ? { opacity: [0.3, 1, 0.3], y: [0, -2, 0] }
                            : { opacity: 0.7 }
                        }
                        transition={{
                          repeat: Infinity,
                          duration: 1.0,
                          delay: dot * 0.18,
                        }}
                        className="w-1.5 h-1.5 rounded-full bg-[#4295FF]"
                      />
                    ))}
                  </div>
                ) : (
                  <motion.div
                    initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full ml-8 rounded-xl rounded-tr-sm border border-[#4295FF]/40 bg-[#0066FF]/12 p-4 text-sm text-[#F5F7FA] leading-relaxed space-y-2"
                  >
                    <p>
                      &ldquo;Good timing—our pipeline is still mostly word of mouth. Open to a brief conversation Thursday.&rdquo;
                    </p>
                    <div className="flex items-center justify-end gap-1.5 text-xs font-medium text-[#27D9A1]">
                      <CheckCircle2 size={13} />
                      <span>Positive Reply</span>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </div>

          {/* PILLAR 04: Meeting Delivery */}
          <div className="rounded-2xl border border-[#1B2738] bg-[#0C1320]/85 p-8 xl:p-9 flex flex-col justify-between gap-8 hover:border-[#4295FF]/35 transition-colors">
            <div className="space-y-2.5 max-w-lg">
              <div className="font-mono text-xs text-[#4295FF]">04 · Meeting Delivery</div>
              <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
                Qualified meetings. Straight to your calendar.
              </h3>
              <p className="font-sans text-[15px] text-[#BFC9D8] leading-relaxed">
                You focus on closing. We handle everything before the call—including prospect briefs.
              </p>
            </div>

            <div className="rounded-xl border border-[#27D9A1]/40 bg-[#05080F] p-6 flex items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="relative flex items-center justify-center w-12 h-12 rounded-xl bg-[#27D9A1]/12 border border-[#27D9A1]/40 text-[#27D9A1] shrink-0">
                  {!reducedMotion && isVisible && (
                    <motion.span
                      aria-hidden="true"
                      animate={{ scale: [1, 1.32, 1], opacity: [0.45, 0, 0.45] }}
                      transition={{ repeat: Infinity, duration: 2.8, ease: "easeInOut" }}
                      className="absolute inset-0 rounded-xl border border-[#27D9A1]/50"
                    />
                  )}
                  <CalendarCheck2 size={20} />
                </div>

                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#27D9A1]">
                    <Check size={13} />
                    <span>Meeting confirmed</span>
                  </div>
                  <div className="font-display text-lg font-semibold text-[#F5F7FA]">
                    Qualified decision-maker
                  </div>
                  <div className="font-sans text-xs text-[#8A99AD]">
                    Calendar brief attached · Demonstration Data
                  </div>
                </div>
              </div>

              <div className="text-right border-l border-[#1B2738] pl-6 shrink-0">
                <div className="font-mono text-base font-semibold text-[#27D9A1] tabular-nums">
                  Thursday · 11:15 AM
                </div>
                <div className="font-sans text-xs text-[#8A99AD] mt-0.5">
                  Confirmed on calendar
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Area, AreaChart, ReferenceDot, ResponsiveContainer } from "recharts";
import { CalendarCheck2, Check, MessageSquare, TrendingUp } from "lucide-react";

const PIPELINE_POINTS = [
  { period: "Wk 1", val: 20 },
  { period: "Wk 2", val: 34 },
  { period: "Wk 3", val: 50 },
  { period: "Wk 4", val: 74 },
  { period: "Wk 5", val: 106 },
  { period: "Wk 6", val: 145 },
];

const CALENDAR_DAYS = [
  {
    day: "Mon",
    date: "14",
    blocks: [
      { time: "09:30", title: "Harbor Logistics", role: "VP Sales", status: "confirmed" as const },
    ],
  },
  {
    day: "Tue",
    date: "15",
    blocks: [
      { time: "11:00", title: "Alder Partners", role: "Founder", status: "confirmed" as const },
      { time: "14:30", title: "Crestline Tech", role: "Head Growth", status: "confirmed" as const },
    ],
  },
  {
    day: "Wed",
    date: "16",
    blocks: [
      { time: "10:00", title: "Redwood Ops", role: "Managing Dir", status: "confirmed" as const },
    ],
  },
  {
    day: "Thu",
    date: "17",
    blocks: [
      { time: "11:15", title: "Summit Advisory", role: "Managing Partner", status: "live" as const },
      { time: "15:00", title: "Beacon B2B", role: "CEO", status: "confirmed" as const },
    ],
  },
  {
    day: "Fri",
    date: "18",
    blocks: [
      { time: "13:30", title: "Kestrel Cloud", role: "CRO", status: "confirmed" as const },
    ],
  },
];

const STAGES = [
  { id: 0, label: "Outreach Sent" },
  { id: 1, label: "Buyer Replied" },
  { id: 2, label: "Meeting Confirmed" },
  { id: 3, label: "Calendar Updated" },
] as const;

export function GravitySignatureVisual() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [stage, setStage] = useState(2);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    if (mq.matches) {
      setStage(3);
      return;
    }

    if (paused) return;
    const timer = window.setInterval(() => {
      setStage((prev) => (prev + 1) % STAGES.length);
    }, 2400);

    return () => window.clearInterval(timer);
  }, [paused]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setTilt({
      rx: Number((-ny * 2.5).toFixed(2)),
      ry: Number((nx * 3.0).toFixed(2)),
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  const replyVisible = stage >= 1;
  const bookingConfirmed = stage >= 2;
  const calendarSynced = stage >= 3;

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full select-none pt-1 pb-6 sm:pt-2 sm:pb-8 lg:-mr-4 xl:-mr-8"
    >
      {/* Orbital Field & Interconnecting Signal Conduits */}
      <svg
        viewBox="0 0 720 560"
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 w-[calc(100%+2rem)] h-[calc(100%+2rem)] opacity-85"
      >
        <defs>
          <radialGradient id="heroAtmos" cx="55%" cy="46%" r="54%">
            <stop offset="0%" stopColor="rgba(0,102,255,0.26)" />
            <stop offset="52%" stopColor="rgba(66,149,255,0.08)" />
            <stop offset="100%" stopColor="rgba(5,8,15,0)" />
          </radialGradient>
          <linearGradient id="conduitLine" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(66,149,255,0.12)" />
            <stop offset="50%" stopColor="rgba(66,149,255,0.65)" />
            <stop offset="100%" stopColor="rgba(39,217,161,0.65)" />
          </linearGradient>
        </defs>

        <rect width="720" height="560" fill="url(#heroAtmos)" />

        {/* Subtle Architectural Orbit Rings */}
        <circle
          cx="370"
          cy="275"
          r="210"
          fill="none"
          stroke="rgba(148,163,184,0.1)"
          strokeDasharray="3 7"
        />
        <circle
          cx="370"
          cy="275"
          r="275"
          fill="none"
          stroke="rgba(66,149,255,0.09)"
        />

        {/* Interconnected Bezier Flows: Conversation -> Confirmation -> Calendar -> Pipeline */}
        <path
          id="flowConvToBooking"
          d="M 275 88 C 350 64, 415 58, 480 68"
          fill="none"
          stroke="url(#conduitLine)"
          strokeWidth="1.4"
          strokeDasharray="4 4"
        />
        <path
          id="flowBookingToCal"
          d="M 555 128 C 540 165, 515 185, 480 225"
          fill="none"
          stroke="url(#conduitLine)"
          strokeWidth="1.4"
        />
        <path
          id="flowCalToGraph"
          d="M 465 340 C 490 385, 510 412, 540 432"
          fill="none"
          stroke="url(#conduitLine)"
          strokeWidth="1.4"
        />

        {!reducedMotion && (
          <>
            <circle r="3.2" fill="#4295FF">
              <animateMotion dur="2.6s" repeatCount="indefinite">
                <mpath href="#flowConvToBooking" />
              </animateMotion>
            </circle>
            <circle r="3" fill="#27D9A1">
              <animateMotion dur="2.4s" begin="0.6s" repeatCount="indefinite">
                <mpath href="#flowBookingToCal" />
              </animateMotion>
            </circle>
            <circle r="2.8" fill="#4295FF">
              <animateMotion dur="2.9s" begin="1.1s" repeatCount="indefinite">
                <mpath href="#flowCalToGraph" />
              </animateMotion>
            </circle>
          </>
        )}
      </svg>

      {/* Spatial 2.5D Multi-Plane Composition (Scaled Larger & Higher) */}
      <div
        className="relative transition-transform duration-300 ease-out lg:pt-8"
        style={{
          transform: reducedMotion
            ? undefined
            : `perspective(1280px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        {/* LAYER 1 (Center Spatial Anchor Plane): Weekly Sales Calendar */}
        <div className="relative mx-auto sm:ml-10 sm:mr-2 mt-4 sm:mt-8 rounded-2xl border border-[#24344B] bg-[#080D16]/94 backdrop-blur-xl p-5 sm:p-6 shadow-[0_38px_96px_-20px_rgba(0,0,0,0.95)]">
          <div className="flex items-center justify-between pb-3.5 mb-3.5 border-b border-[#1B2738]">
            <div>
              <div className="font-display text-sm sm:text-base font-semibold text-[#F5F7FA]">
                Executive Sales Calendar
              </div>
              <div className="font-sans text-xs text-[#8A99AD]">
                Oct 14 – Oct 18 · Qualified decision-makers
              </div>
            </div>
            <span className="font-mono text-xs text-[#4295FF] tabular-nums font-medium">
              {calendarSynced ? "7 calls booked" : "6 calls booked"}
            </span>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 sm:gap-2.5">
            {CALENDAR_DAYS.map((col, colIdx) => {
              const hideOnSmallMobile = colIdx === 1 || colIdx === 4;
              return (
              <div key={col.day} className={`space-y-2 min-w-0 ${hideOnSmallMobile ? "hidden sm:block" : ""}`}>
                <div className="text-center pb-1.5 border-b border-[#1B2738]/75">
                  <div className="font-sans text-[11px] text-[#8A99AD]">{col.day}</div>
                  <div className="font-mono text-xs sm:text-sm font-medium text-[#F5F7FA] tabular-nums">
                    {col.date}
                  </div>
                </div>

                <div className="space-y-2 min-h-[136px]">
                  {col.blocks.map((block) => {
                    const isLiveSlot = block.status === "live";
                    const isFilled = !isLiveSlot || calendarSynced;
                    return (
                      <motion.div
                        key={`${col.day}-${block.time}`}
                        layout
                        animate={{
                          opacity: isFilled ? 1 : 0.35,
                          scale: isLiveSlot && calendarSynced ? [0.97, 1.02, 1] : 1,
                        }}
                        transition={{ duration: 0.3 }}
                        className={`rounded-lg p-2 sm:p-2.5 border transition-colors ${
                          isLiveSlot && calendarSynced
                            ? "bg-[#27D9A1]/14 border-[#27D9A1]/70 shadow-[0_0_26px_-6px_rgba(39,217,161,0.55)]"
                            : isLiveSlot
                              ? "bg-[#05080F] border-dashed border-[#24344B]"
                              : "bg-[#0C1320] border-[#1B2738] hover:border-[#4295FF]/45"
                        }`}
                      >
                        <div
                          className={`font-mono text-[10px] tabular-nums font-medium ${
                            isLiveSlot && calendarSynced ? "text-[#27D9A1]" : "text-[#4295FF]"
                          }`}
                        >
                          {block.time}
                        </div>
                        <div className="font-sans text-[11px] sm:text-xs font-medium text-[#F5F7FA] truncate mt-0.5">
                          {isFilled ? block.title : "Open"}
                        </div>
                        <div className="hidden sm:block font-sans text-[10px] text-[#8A99AD] truncate">
                          {isFilled ? block.role : "Available"}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
              );
            })}
          </div>
        </div>

        {/* LAYER 2 (Floating Top-Left Glass Plane): Active Prospect Conversation */}
        <div className="relative sm:absolute sm:-top-2 sm:left-0 z-20 mt-4 sm:mt-0 w-full sm:w-[325px] rounded-2xl border border-[#2A3D58] bg-[#0C1320]/96 backdrop-blur-xl p-4 sm:p-4.5 shadow-[0_30px_68px_-14px_rgba(0,0,0,0.94)]">
          <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#1B2738]">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-7 h-7 rounded-full bg-[#0066FF]/20 border border-[#4295FF]/40 flex items-center justify-center text-[#4295FF] shrink-0">
                <MessageSquare size={13} />
              </div>
              <div className="min-w-0">
                <div className="font-display text-xs font-semibold text-[#F5F7FA] truncate">
                  Managing Partner · Summit Advisory
                </div>
                <div className="font-sans text-[11px] text-[#8A99AD]">
                  Active expansion outreach
                </div>
              </div>
            </div>
            <span className="font-mono text-[10px] text-[#4295FF] shrink-0">
              {replyVisible ? "Qualified" : "1-to-1"}
            </span>
          </div>

          <div className="space-y-2.5">
            <div className="rounded-xl bg-[#080D16] border border-[#1B2738] px-3 py-2 text-xs text-[#BFC9D8] leading-relaxed">
              &ldquo;Noticed Summit Advisory opened a second practice. How is your team keeping senior partner calendars consistently filled?&rdquo;
            </div>

            <AnimatePresence>
              {replyVisible && (
                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-xl bg-[#0066FF]/15 border border-[#4295FF]/45 px-3 py-2 text-xs text-[#F5F7FA] leading-relaxed ml-4"
                >
                  &ldquo;Timely question—we rely too much on referrals. Open Thursday at 11:15 AM.&rdquo;
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* LAYER 3 (Visual Focal Point): Prominent Confirmed Meeting Notification */}
        <AnimatePresence>
          {bookingConfirmed && (
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative sm:absolute sm:-top-1 sm:-right-3 z-30 mt-4 sm:mt-0 w-full sm:w-[305px] rounded-2xl border border-[#27D9A1]/65 bg-[#0C1524]/98 backdrop-blur-xl px-4 py-3.5 shadow-[0_28px_70px_-10px_rgba(39,217,161,0.28),0_20px_50px_-12px_rgba(0,0,0,0.95)] flex items-center gap-3.5"
            >
              <div className="w-9 h-9 rounded-xl bg-[#27D9A1]/20 border border-[#27D9A1]/40 flex items-center justify-center text-[#27D9A1] shrink-0">
                <CalendarCheck2 size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-display text-sm font-semibold text-[#F5F7FA] flex items-center gap-1.5">
                  <span>Qualified Meeting Booked</span>
                  <Check size={14} className="text-[#27D9A1] shrink-0" />
                </div>
                <div className="font-mono text-xs text-[#27D9A1] tabular-nums truncate mt-0.5">
                  Summit Advisory · Thu 11:15 AM
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* LAYER 4 (Floating Bottom-Right Plane): Sales Pipeline Growth Curve */}
        <div className="relative sm:absolute sm:-bottom-7 sm:-right-2 z-20 mt-4 sm:mt-0 w-full sm:w-[295px] rounded-2xl border border-[#24344B] bg-[#0C1320]/96 backdrop-blur-xl p-4 shadow-[0_28px_64px_-16px_rgba(0,0,0,0.94)]">
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-sans text-xs font-medium text-[#BFC9D8]">
              Sales Pipeline Trajectory
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-xs text-[#4295FF] tabular-nums font-medium">
              <TrendingUp size={12} />
              <span>{calendarSynced ? "$145K" : "$106K"}</span>
            </span>
          </div>

          <div className="w-full h-[72px]">
            <ResponsiveContainer width="100%" height={72}>
              <AreaChart
                data={PIPELINE_POINTS}
                margin={{ top: 8, right: 8, left: 2, bottom: 2 }}
              >
                <defs>
                  <linearGradient id="heroFloatingCurve" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0066FF" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="#0066FF" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <Area
                  type="monotone"
                  dataKey="val"
                  stroke="#4295FF"
                  strokeWidth={2.2}
                  fill="url(#heroFloatingCurve)"
                  isAnimationActive={!reducedMotion}
                />
                {calendarSynced && (
                  <ReferenceDot
                    x="Wk 6"
                    y={145}
                    r={4.5}
                    fill="#27D9A1"
                    stroke="#05080F"
                    strokeWidth={1.5}
                  />
                )}
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Sequence Scrub Controls & Demonstration Label */}
      <div className="mt-6 sm:mt-11 flex flex-wrap items-center justify-between gap-3 px-1">
        <div className="flex items-center gap-1">
          {STAGES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setPaused(true);
                setStage(s.id);
              }}
              aria-label={`Preview stage: ${s.label}`}
              className="py-3.5 px-1 cursor-pointer flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4295FF] rounded"
            >
              <span
                className={`block h-1.5 rounded-full transition-all ${
                  stage === s.id
                    ? "w-6 bg-[#4295FF]"
                    : "w-2 bg-[#1B2738] hover:bg-[#8A99AD]"
                }`}
              />
            </button>
          ))}
          <span className="ml-2 font-sans text-xs text-[#A0AEC0]">
            {STAGES[stage].label}
          </span>
        </div>

        <span className="font-sans text-xs text-[#8A99AD]">
          Demonstration Data
        </span>
      </div>
    </div>
  );
}

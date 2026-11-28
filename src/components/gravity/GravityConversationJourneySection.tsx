import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "framer-motion";
import {
  CalendarCheck2,
  CheckCircle2,
  MessageSquare,
  RotateCw,
  ShieldCheck,
  UserCheck,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface BubbleMessage {
  id: string;
  from: "founder" | "buyer";
  author: string;
  time: string;
  body: string;
}

interface JourneyStage {
  num: string;
  label: string;
  heading: string;
  caption: string;
  senderRole: string;
  buyerCard?: {
    name: string;
    company: string;
    checks: string[];
  };
  bubbles?: BubbleMessage[];
  calendarEvent?: {
    title: string;
    time: string;
    attendees: string;
    note: string;
  };
}

const JOURNEY_STAGES: JourneyStage[] = [
  {
    num: "01",
    label: "Finding the right buyer",
    heading: "Right-fit decision-maker found",
    caption: "We research buyers by role, company size and clear fit with your service.",
    senderRole: "Managing Partner · Ridgeway Advisory (28 employees)",
    buyerCard: {
      name: "Daniel Brooks · Managing Partner",
      company: "Ridgeway Advisory · B2B Consulting · United Kingdom",
      checks: ["Decision-maker role", "Target company size", "Clear offer fit"],
    },
  },
  {
    num: "02",
    label: "Starting a conversation",
    heading: "Natural message sent in your voice",
    caption: "No stiff sales pitch. A brief, relevant opener starts a real conversation.",
    senderRole: "Sent from your Founder profile",
    bubbles: [
      {
        id: "m1",
        from: "founder",
        author: "Your Founder Profile",
        time: "Mon · 9:42 AM",
        body: "Hi Daniel — saw Ridgeway expanded into two new regional markets this quarter. As your team grows, how are you keeping qualified new client calls steady each month?",
      },
    ],
  },
  {
    num: "03",
    label: "Following up",
    heading: "Patient follow-up gets a real reply",
    caption: "Busy founders rarely reply to a first note. Polite follow-ups bring them back to the thread.",
    senderRole: "Reply received after gentle follow-up",
    bubbles: [
      {
        id: "m2",
        from: "founder",
        author: "Your Founder Profile",
        time: "Thu · 10:15 AM",
        body: "Quick follow-up here, Daniel — sharing a quick note in case referrals have been quieter between projects this month.",
      },
      {
        id: "m3",
        from: "buyer",
        author: "Daniel · Managing Partner",
        time: "Thu · 1:08 PM",
        body: "Thanks for nudging me. Honestly, almost everything comes from referrals right now, which makes some months slow. Open to seeing how you handle it.",
      },
    ],
  },
  {
    num: "04",
    label: "Qualifying interest",
    heading: "Fit and timing confirmed",
    caption: "Our team replies promptly, checks your agreed criteria and confirms genuine interest.",
    senderRole: "Meets your agreed call criteria",
    bubbles: [
      {
        id: "m4",
        from: "buyer",
        author: "Daniel · Managing Partner",
        time: "Thu · 2:20 PM",
        body: "Looking to add 4–6 new retainer clients over the next two quarters. Thursday morning works well if you want to walk through how you work.",
      },
      {
        id: "m5",
        from: "founder",
        author: "Your Founder Profile",
        time: "Thu · 2:27 PM",
        body: "Glad to hear it, Daniel. Just sent over a calendar invite for Thursday at 11:00 AM with a brief agenda.",
      },
    ],
  },
  {
    num: "05",
    label: "Booking a meeting",
    heading: "Confirmed call placed on your calendar",
    caption: "You receive the calendar invite and buyer context—ready to walk into the call and close.",
    senderRole: "Confirmed directly on your calendar",
    calendarEvent: {
      title: "Intro Strategy Call · Ridgeway Advisory",
      time: "Thursday · 11:00 AM – 11:30 AM",
      attendees: "Daniel Brooks (Managing Partner) + Your Team",
      note: "Qualified B2B advisory firm looking for steady retainer clients beyond referrals.",
    },
  },
];

const STAGE_ICONS = [
  UserCheck,
  MessageSquare,
  RotateCw,
  ShieldCheck,
  CalendarCheck2,
];

function StageDetailContent({
  stage,
  reducedMotion,
}: {
  stage: JourneyStage;
  reducedMotion: boolean;
}) {
  return (
    <div className="space-y-3 sm:space-y-4">
      {stage.buyerCard && (
        <div className="rounded-xl border border-[#1B2738] bg-[#05080F]/90 p-4 sm:p-5 space-y-2.5">
          <div className="font-display text-base sm:text-lg font-semibold text-[#F5F7FA]">
            {stage.buyerCard.name}
          </div>
          <p className="font-sans text-sm sm:text-base text-[#9FB0C7] leading-relaxed">
            {stage.buyerCard.company}
          </p>
          <div className="pt-2.5 border-t border-[#1B2738] flex flex-wrap gap-x-5 gap-y-1.5 text-xs sm:text-sm font-sans text-[#27D9A1]">
            {stage.buyerCard.checks.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </div>
      )}

      {stage.bubbles?.map((bubble, bIdx) => (
        <motion.div
          key={bubble.id}
          initial={reducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.24,
            delay: reducedMotion ? 0 : bIdx * 0.1,
            ease: [0.16, 1, 0.3, 1],
          }}
          className={`rounded-xl p-3.5 sm:p-5 space-y-1.5 border ${
            bubble.from === "founder"
              ? "border-[#4295FF]/30 bg-[#0066FF]/[0.08]"
              : "border-[#27D9A1]/35 bg-[#27D9A1]/[0.07]"
          }`}
        >
          <div className="flex items-center justify-between gap-2 text-xs sm:text-sm font-sans">
            <span
              className={`font-medium ${
                bubble.from === "founder" ? "text-[#4295FF]" : "text-[#27D9A1]"
              }`}
            >
              {bubble.author}
            </span>
            <span className="text-xs text-[#8A99AD] shrink-0">{bubble.time}</span>
          </div>
          <p className="font-sans text-sm sm:text-base text-[#F5F7FA] leading-relaxed">
            &ldquo;{bubble.body}&rdquo;
          </p>
        </motion.div>
      ))}

      {stage.calendarEvent && (
        <div className="rounded-xl border border-[#27D9A1]/45 bg-[#27D9A1]/[0.08] p-4 sm:p-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#27D9A1]">
              <CalendarCheck2 size={16} />
              <span>Meeting Confirmed on Your Calendar</span>
            </span>
            <span className="font-sans text-xs text-[#8A99AD]">
              Demonstration Data
            </span>
          </div>

          <div className="space-y-1">
            <div className="font-display text-lg sm:text-xl font-semibold text-[#F5F7FA]">
              {stage.calendarEvent.title}
            </div>
            <div className="font-sans text-sm sm:text-base text-[#D7E0EC]">
              {stage.calendarEvent.time}
            </div>
            <div className="font-sans text-xs sm:text-sm text-[#9FB0C7]">
              {stage.calendarEvent.attendees}
            </div>
          </div>

          <div className="pt-2.5 border-t border-[#27D9A1]/25 font-sans text-sm sm:text-base text-[#BFC9D8]">
            {stage.calendarEvent.note}
          </div>
        </div>
      )}
    </div>
  );
}

export function GravityConversationJourneySection() {
  const desktopRunwayRef = useRef<HTMLDivElement | null>(null);
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const prefersReduced = Boolean(useReducedMotion());

  // Desktop-only sticky scroll dwell choreography (disabled cleanly on mobile & reduced motion)
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const el = desktopRunwayRef.current;
        if (!el) return;

        const st = ScrollTrigger.create({
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const total = JOURNEY_STAGES.length;
            const idx = Math.min(total - 1, Math.max(0, Math.floor(self.progress * total)));
            setActiveIdx((prev) => (prev !== idx ? idx : prev));
          },
        });

        return () => st.kill();
      }
    );

    return () => mm.revert();
  }, []);

  const jumpToStep = (idx: number) => {
    setActiveIdx(idx);
    const el = desktopRunwayRef.current;
    if (!el || prefersReduced) return;

    const totalScrollable = el.offsetHeight - window.innerHeight;
    if (totalScrollable <= 0) return;

    const sectionTop = el.getBoundingClientRect().top + window.scrollY;
    const stepMidProgress = (idx + 0.5) / JOURNEY_STAGES.length;
    const targetY = sectionTop + totalScrollable * stepMidProgress;

    const lenis = (
      window as unknown as {
        __lenis?: { scrollTo: (y: number, opts?: { duration?: number }) => void };
      }
    ).__lenis;

    if (lenis) {
      lenis.scrollTo(targetY, { duration: 0.65 });
    } else {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  const currentStage = JOURNEY_STAGES[activeIdx];
  const sourceY = 12 + activeIdx * 19;

  return (
    <section
      id="journey"
      className="relative bg-[#05080F] text-left scroll-mt-20 overflow-x-clip"
    >
      {/* MOBILE & TABLET (< 1024px): Natural vertical scroll — NO pinning or scroll hijacking */}
      <div className="lg:hidden py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl space-y-8">
          <div className="space-y-2.5">
            <div className="font-sans text-xs font-medium text-[#4295FF]">
              How Gravity Works
            </div>
            <h2
              className="font-display font-semibold tracking-[-0.025em] leading-[1.1] text-[#F5F7FA] [text-wrap:balance]"
              style={{ fontSize: "clamp(1.65rem, 3.2vw, 2.85rem)" }}
            >
              From a stranger to your next sales call.
            </h2>
            <p className="font-sans text-[15px] sm:text-base text-[#BFC9D8] leading-relaxed">
              Five clear steps that turn a cold LinkedIn profile into a confirmed meeting on your calendar.
            </p>
            <div className="font-sans text-xs text-[#8A99AD]">
              Demonstration Data
            </div>
          </div>

          <div className="space-y-5">
            {JOURNEY_STAGES.map((stage, idx) => {
              const Icon = STAGE_ICONS[idx];
              const isFinal = stage.num === "05";
              return (
                <motion.article
                  key={stage.num}
                  initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className={`rounded-2xl border p-4 sm:p-6 space-y-4 ${
                    isFinal
                      ? "border-[#27D9A1]/40 bg-[#08121B]/95"
                      : "border-[#1B2738] bg-[#080E19]/95"
                  }`}
                >
                  <div className="flex items-start gap-3 pb-3 border-b border-[#1B2738]">
                    <span
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                        isFinal
                          ? "bg-[#27D9A1]/18 text-[#27D9A1]"
                          : "bg-[#0066FF]/18 text-[#4295FF]"
                      }`}
                    >
                      <Icon size={17} />
                    </span>
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div
                        className={`font-mono text-xs font-medium tabular-nums ${
                          isFinal ? "text-[#27D9A1]" : "text-[#4295FF]"
                        }`}
                      >
                        Step {stage.num} · {stage.label}
                      </div>
                      <h3 className="font-display text-lg font-semibold text-[#F5F7FA] leading-snug">
                        {stage.heading}
                      </h3>
                    </div>
                  </div>

                  <p className="font-sans text-[15px] text-[#BFC9D8] leading-relaxed">
                    {stage.caption}
                  </p>

                  <StageDetailContent stage={stage} reducedMotion={prefersReduced} />
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>

      {/* DESKTOP (>= 1024px): Approved Sticky Scroll Dwell Choreography */}
      <div
        ref={desktopRunwayRef}
        className={`hidden lg:block ${
          prefersReduced ? "py-24" : "min-h-[340vh]"
        }`}
      >
        <div
          className={
            prefersReduced
              ? ""
              : "sticky top-0 min-h-[100dvh] flex items-center py-20"
          }
        >
          <div className="container mx-auto px-6 lg:px-8 max-w-7xl w-full space-y-8">
            <div className="flex items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <div className="font-sans text-sm font-medium text-[#4295FF]">
                  How Gravity Works
                </div>
                <h2
                  className="font-display font-semibold tracking-[-0.025em] leading-[1.08] text-[#F5F7FA] [text-wrap:balance]"
                  style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.85rem)" }}
                >
                  From a stranger to your next sales call.
                </h2>
                <p className="font-sans text-base text-[#BFC9D8] leading-relaxed">
                  Five clear steps that turn a cold LinkedIn profile into a confirmed meeting on your calendar.
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="font-mono text-xs text-[#4295FF] tabular-nums">
                  Step {currentStage.num} / 05
                </span>
                <span aria-hidden="true" className="text-[#263449]">·</span>
                <span className="font-sans text-sm text-[#8A99AD]">
                  Demonstration Data
                </span>
              </div>
            </div>

            <div className="relative grid grid-cols-12 gap-12 items-start">
              <svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute left-[41.2%] top-2 w-[4.8%] h-[300px] z-10 overflow-visible"
              >
                <defs>
                  <linearGradient id="gravity-beam-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#4295FF" stopOpacity="0.25" />
                    <stop offset="50%" stopColor="#4295FF" stopOpacity="1" />
                    <stop offset="100%" stopColor="#27D9A1" stopOpacity="0.95" />
                  </linearGradient>
                </defs>
                <path
                  d={`M 0 ${sourceY} C 50 ${sourceY}, 50 48, 100 48`}
                  fill="none"
                  stroke="#1B2738"
                  strokeWidth="2.5"
                  vectorEffect="non-scaling-stroke"
                />
                {!prefersReduced && (
                  <motion.path
                    key={activeIdx}
                    d={`M 0 ${sourceY} C 50 ${sourceY}, 50 48, 100 48`}
                    fill="none"
                    stroke="url(#gravity-beam-grad)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray="16 24"
                    vectorEffect="non-scaling-stroke"
                    initial={{ strokeDashoffset: 40, opacity: 0.4 }}
                    animate={{ strokeDashoffset: [40, 0], opacity: 1 }}
                    transition={{
                      strokeDashoffset: { repeat: Infinity, duration: 1.5, ease: "linear" },
                      opacity: { duration: 0.25 },
                    }}
                  />
                )}
              </svg>

              {/* Left Column: 5 Progress Steps */}
              <div className="col-span-5 divide-y divide-[#1B2738] border-y border-[#1B2738]">
                {JOURNEY_STAGES.map((stage, idx) => {
                  const isCurrent = idx === activeIdx;
                  const isCompleted = idx < activeIdx;
                  const isFinal = stage.num === "05";
                  const Icon = STAGE_ICONS[idx];

                  return (
                    <button
                      key={stage.num}
                      type="button"
                      onClick={() => jumpToStep(idx)}
                      className={`w-full min-h-[52px] py-3.5 px-3 text-left flex items-start gap-3.5 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4295FF] ${
                        isCurrent ? "bg-[#0B121F]/90" : "hover:bg-[#080E19]/60"
                      }`}
                    >
                      <span
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                          isCurrent
                            ? isFinal
                              ? "bg-[#27D9A1]/18 text-[#27D9A1]"
                              : "bg-[#0066FF]/22 text-[#4295FF]"
                            : isCompleted
                              ? "bg-[#27D9A1]/12 text-[#27D9A1]"
                              : "bg-[#0C1320] text-[#64748B]"
                        }`}
                      >
                        {isCompleted ? <CheckCircle2 size={16} /> : <Icon size={16} />}
                      </span>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`font-display text-base font-semibold ${
                              isCurrent
                                ? isFinal
                                  ? "text-[#27D9A1]"
                                  : "text-[#F5F7FA]"
                                : "text-[#BFC9D8]"
                            }`}
                          >
                            {stage.label}
                          </span>
                          <span className="font-mono text-xs text-[#64748B] tabular-nums">
                            {stage.num}
                          </span>
                        </div>
                        {isCurrent && (
                          <p className="font-sans text-sm xl:text-base text-[#9FB0C7] leading-relaxed mt-1">
                            {stage.caption}
                          </p>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right Active Step Preview Card */}
              <div className="col-span-7">
                <div className="rounded-2xl border border-[#1B2738] bg-[#080E19]/95 p-7 min-h-[340px] flex flex-col justify-between gap-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#1B2738]">
                    <div className="space-y-0.5">
                      <div className="font-sans text-sm text-[#4295FF] font-medium">
                        Step {currentStage.num} · {currentStage.label}
                      </div>
                      <h3 className="font-display text-xl font-semibold text-[#F5F7FA]">
                        {currentStage.heading}
                      </h3>
                    </div>
                    <span className="font-sans text-sm text-[#8A99AD]">
                      {currentStage.senderRole}
                    </span>
                  </div>

                  <motion.div
                    key={currentStage.num}
                    initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="my-auto"
                  >
                    <StageDetailContent stage={currentStage} reducedMotion={prefersReduced} />
                  </motion.div>

                  <div className="pt-2.5 border-t border-[#1B2738] flex items-center justify-between gap-2 text-sm text-[#8A99AD]">
                    <span>
                      Scroll gently to step through each stage (Demonstration Data)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

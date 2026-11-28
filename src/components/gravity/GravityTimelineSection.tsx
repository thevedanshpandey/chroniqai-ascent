import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2, Users } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const TIMELINE_MILESTONES = [
  {
    timeframe: "Week 1",
    title: "Week 1 — We build your system.",
    desc: "We polish your team's LinkedIn profiles, sharpen your messaging, research your ideal buyers and build your outreach list.",
  },
  {
    timeframe: "Days 8–21",
    title: "Days 8–21 — We launch and test.",
    desc: "We begin outreach and handle every reply personally so you can evaluate real buyer conversations and early booked calls.",
  },
  {
    timeframe: "Day 22",
    title: "Day 22 — We review results together.",
    desc: "We sit down together, look at your early calls and conversations, and decide whether moving forward into Month 2 validation makes sense.",
  },
  {
    timeframe: "Months 3–12",
    title: "Months 3–12 — We optimise and scale.",
    desc: "Once Month 2 validation is complete, we keep refining what works, reaching fresh buyer segments and keeping your calendar steady.",
  },
];

export function GravityTimelineSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const desktopLineRef = useRef<HTMLDivElement | null>(null);
  const mobileLineRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (desktopLineRef.current) {
        gsap.fromTo(
          desktopLineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 72%",
              end: "bottom 65%",
              scrub: true,
            },
          }
        );
      }

      if (mobileLineRef.current) {
        gsap.fromTo(
          mobileLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 75%",
              end: "bottom 70%",
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="timeline"
      className="relative py-12 sm:py-28 bg-[#080D16] border-y border-[#1B2738] text-left scroll-mt-24 overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl space-y-10 sm:space-y-12">
        <div className="max-w-2xl space-y-3">
          <div className="font-sans text-xs sm:text-sm font-medium text-[#4295FF]">
            How We Work Together
          </div>
          <h2
            className="font-display font-semibold tracking-[-0.025em] leading-[1.1] text-[#F5F7FA] [text-wrap:balance]"
            style={{ fontSize: "clamp(1.75rem, 3.4vw, 3.1rem)" }}
          >
            Here&apos;s what happens after you start.
          </h2>
          <p className="font-sans text-[15px] sm:text-base text-[#BFC9D8] leading-relaxed">
            Built around real results early, a clear Day 22 check-in, and Month 2 validation before scaling long-term.
          </p>
        </div>

        {/* Desktop Connected Horizontal Timeline — Timeframes placed cleanly ABOVE the line, content cleanly BELOW */}
        <div className="hidden lg:block pt-2">
          {/* 1. Timeframe Labels Row (Well above the rail) */}
          <div className="grid grid-cols-4 gap-8 mb-4">
            {TIMELINE_MILESTONES.map((step, idx) => (
              <div key={step.timeframe}>
                <span
                  className={`inline-block font-mono text-sm font-medium ${
                    idx === 3 ? "text-[#27D9A1]" : "text-[#4295FF]"
                  }`}
                >
                  {step.timeframe}
                </span>
              </div>
            ))}
          </div>

          {/* 2. Dedicated Dot & Connecting Line Row (Line only touches the dots, never text) */}
          <div className="relative h-6 flex items-center">
            <div
              aria-hidden="true"
              className="absolute left-3 right-3 top-1/2 -translate-y-1/2 h-[2px] bg-[#1B2738]"
            />
            <div
              ref={desktopLineRef}
              aria-hidden="true"
              style={{ transformOrigin: "left center" }}
              className="absolute left-3 right-3 top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-[#4295FF] via-[#4295FF] to-[#27D9A1]"
            />

            <div className="grid grid-cols-4 gap-8 w-full relative z-10">
              {TIMELINE_MILESTONES.map((step, idx) => (
                <div key={step.timeframe} className="flex items-center">
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center bg-[#080D16] ${
                      idx === 3 ? "border-[#27D9A1]" : "border-[#4295FF]"
                    }`}
                  >
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${
                        idx === 3 ? "bg-[#27D9A1]" : "bg-[#4295FF]"
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Milestone Copy Row (Generous spacing below the rail) */}
          <div className="grid grid-cols-4 gap-8 mt-6">
            {TIMELINE_MILESTONES.map((step) => (
              <div key={step.timeframe} className="space-y-2.5">
                <h3 className="font-display text-lg font-semibold text-[#F5F7FA] leading-snug">
                  {step.title}
                </h3>
                <p className="font-sans text-base text-[#BFC9D8] leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile / Tablet Connected Vertical Timeline (Generous space between vertical line and text) */}
        <div className="lg:hidden relative pl-10 space-y-9">
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[11px] w-[2px] bg-[#1B2738]"
          />
          <div
            ref={mobileLineRef}
            aria-hidden="true"
            style={{ transformOrigin: "top center" }}
            className="absolute top-3 bottom-3 left-[11px] w-[2px] bg-gradient-to-b from-[#4295FF] to-[#27D9A1]"
          />

          {TIMELINE_MILESTONES.map((step, idx) => (
            <div key={step.timeframe} className="relative space-y-2">
              <span
                aria-hidden="true"
                className={`absolute -left-10 top-0.5 w-6 h-6 rounded-full border-2 bg-[#080D16] flex items-center justify-center ${
                  idx === 3 ? "border-[#27D9A1]" : "border-[#4295FF]"
                }`}
              >
                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    idx === 3 ? "bg-[#27D9A1]" : "bg-[#4295FF]"
                  }`}
                />
              </span>

              <div
                className={`font-mono text-xs font-medium ${
                  idx === 3 ? "text-[#27D9A1]" : "text-[#4295FF]"
                }`}
              >
                {step.timeframe}
              </div>
              <h3 className="font-display text-lg font-semibold text-[#F5F7FA]">
                {step.title}
              </h3>
              <p className="font-sans text-[15px] sm:text-base text-[#BFC9D8] leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Clear Team Account Requirement & Month 2 Validation Notice */}
        <div className="pt-6 border-t border-[#1B2738] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[15px] sm:text-base text-[#BFC9D8]">
          <div className="inline-flex items-start sm:items-center gap-3">
            <Users size={18} className="text-[#4295FF] shrink-0 mt-1 sm:mt-0" />
            <span>
              We require at least two authorised LinkedIn profiles from your team so outreach stays balanced and reliable.
            </span>
          </div>
          <span className="inline-flex items-center gap-2 text-sm text-[#27D9A1] shrink-0">
            <CheckCircle2 size={16} />
            <span>Day 22 review &amp; Month 2 validation</span>
          </span>
        </div>
      </div>
    </section>
  );
}

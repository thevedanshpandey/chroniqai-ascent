import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, CheckCircle2, Pause, Play, Star } from "lucide-react";
import { REAL_CASE_STUDIES, type CaseStudyItem } from "@/data/caseStudies";
import { LuxuryButton } from "@/components/ui/luxury-button";

function parseRevenueParts(cs: CaseStudyItem): { amount: string; typeLabel: string } {
  const match = cs.revenueOutcome.match(/^(\+?\$[\d,.]+K?M?)\s+(.+)$/i);
  if (!match) {
    return { amount: cs.revenueOutcome, typeLabel: cs.revenueType };
  }
  return { amount: match[1], typeLabel: match[2].trim() };
}

export function GravityResultsSection() {
  const featured =
    REAL_CASE_STUDIES.find((c) => c.number === "05") ?? REAL_CASE_STUDIES[0];
  const otherOutcomes = REAL_CASE_STUDIES.filter((c) => c.number !== "05");

  const trackRef = useRef<HTMLDivElement | null>(null);
  const firstSetRef = useRef<HTMLDivElement | null>(null);
  const offsetRef = useRef(0);
  const loopWidthRef = useRef(0);
  const dragMovedRef = useRef(false);
  const dragStateRef = useRef<{ active: boolean; startX: number; startOffset: number }>({
    active: false,
    startX: 0,
    startOffset: 0,
  });

  const [isPaused, setIsPaused] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPrefersReduced(reduced);

    const measure = () => {
      if (firstSetRef.current) {
        loopWidthRef.current = firstSetRef.current.offsetWidth + 20;
      }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (
      prefersReduced ||
      isPaused ||
      isHovering ||
      isFocused ||
      isDragging ||
      !isVisible
    ) {
      return;
    }

    let rafId = 0;
    let last = performance.now();
    const speedPxPerSec = 42;

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const loopW = loopWidthRef.current;

      if (loopW > 0 && trackRef.current) {
        offsetRef.current += speedPxPerSec * dt;
        if (offsetRef.current >= loopW) {
          offsetRef.current -= loopW;
        }
        trackRef.current.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReduced, isPaused, isHovering, isFocused, isDragging, isVisible]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    dragMovedRef.current = false;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startOffset: offsetRef.current,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active || !trackRef.current) return;
    const dx = e.clientX - dragStateRef.current.startX;
    if (Math.abs(dx) > 6) dragMovedRef.current = true;
    const loopW = loopWidthRef.current || 1;
    let next = (dragStateRef.current.startOffset - dx) % loopW;
    if (next < 0) next += loopW;
    offsetRef.current = next;
    trackRef.current.style.transform = `translate3d(-${next}px, 0, 0)`;
  };

  const handlePointerEnd = () => {
    dragStateRef.current.active = false;
    setIsDragging(false);
    window.setTimeout(() => {
      dragMovedRef.current = false;
    }, 60);
  };

  const renderOutcomeSet = (isClone: boolean) => (
    <div
      ref={!isClone ? firstSetRef : undefined}
      aria-hidden={isClone || undefined}
      className="flex shrink-0 items-stretch gap-5"
    >
      {otherOutcomes.map((cs) => {
        const { amount, typeLabel } = parseRevenueParts(cs);
        const hasFiveStarReview = cs.rating === 5;

        return (
          <Link
            key={`${isClone ? "clone" : "orig"}-${cs.slug}`}
            to={`/case-studies/${cs.slug}`}
            tabIndex={isClone ? -1 : 0}
            onClick={(e) => {
              if (dragMovedRef.current) e.preventDefault();
            }}
            className="group w-[264px] sm:w-[315px] shrink-0 rounded-2xl border border-[#1B2738] bg-[#0B121E]/95 p-4 sm:p-6 flex flex-col justify-between gap-4 sm:gap-5 transition-colors duration-200 hover:border-[#4295FF]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4295FF]"
          >
            <div className="space-y-3.5">
              <div className="flex items-start justify-between gap-2">
                {hasFiveStarReview ? (
                  <div
                    className="flex items-center gap-0.5"
                    aria-label="5 out of 5 client rating"
                  >
                    {[0, 1, 2, 3, 4].map((starIdx) => (
                      <Star
                        key={starIdx}
                        size={16}
                        className="text-[#F59E0B] fill-[#F59E0B] shrink-0"
                      />
                    ))}
                  </div>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#27D9A1]">
                    <CheckCircle2 size={14} className="shrink-0" />
                    <span>Verified outcome</span>
                  </span>
                )}

                <ArrowUpRight
                  size={16}
                  className="text-[#8A99AD] group-hover:text-[#4295FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                />
              </div>

              <div className="font-display text-base font-medium text-[#F5F7FA] truncate">
                {cs.clientType}
              </div>

              <div>
                <div className="font-display text-3xl font-semibold tracking-tight leading-none text-[#4295FF] tabular-nums whitespace-nowrap">
                  {amount}
                </div>
                <div className="font-sans text-sm text-[#9FB0C7] mt-1.5 truncate">
                  {typeLabel}
                </div>
              </div>
            </div>

            <div className="pt-3.5 border-t border-[#1B2738] flex items-center justify-between gap-2 text-sm font-sans text-[#BFC9D8] tabular-nums whitespace-nowrap">
              <span>{cs.meetings} meetings</span>
              <span aria-hidden="true" className="text-[#263449]">·</span>
              <span>{cs.clients} clients</span>
              <span aria-hidden="true" className="text-[#263449]">·</span>
              <span className="text-[#8A99AD]">{cs.duration}</span>
            </div>
          </Link>
        );
      })}
    </div>
  );

  return (
    <section
      id="results"
      className="relative py-12 sm:py-28 bg-[#05080F] text-left scroll-mt-24 overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl space-y-10 sm:space-y-14">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6">
          <div className="space-y-3">
            <div className="font-sans text-xs sm:text-sm font-medium text-[#4295FF]">
              Client Results
            </div>
            <h2
              className="font-display font-semibold tracking-[-0.025em] leading-[1.1] text-[#F5F7FA] [text-wrap:balance]"
              style={{ fontSize: "clamp(1.75rem, 3.5vw, 3.15rem)" }}
            >
              Real clients. Real results.
            </h2>
          </div>

          <Link to="/case-studies" className="w-full sm:w-auto shrink-0">
            <LuxuryButton variant="outline" size="default" className="w-full sm:w-auto min-h-[44px]">
              <span>View All Case Studies</span>
              <ArrowRight size={15} />
            </LuxuryButton>
          </Link>
        </div>

        {/* Clean Featured Case Study #05 Spotlight (No heavy 4-metric table grid) */}
        <div className="pt-8 sm:pt-10 border-t border-[#1B2738] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="font-sans text-sm font-medium text-[#27D9A1] inline-flex items-center gap-2">
              <CheckCircle2 size={15} />
              <span>Featured Outcome · Case Study #{featured.number}</span>
            </div>

            <div className="space-y-1">
              <div
                className="font-display font-semibold tracking-[-0.03em] leading-none text-[#4295FF] tabular-nums whitespace-nowrap"
                style={{ fontSize: "clamp(2.25rem, 4.6vw, 4.25rem)" }}
              >
                $45,000
              </div>
              <div className="font-sans text-base font-medium text-[#9FB0C7]">
                in new revenue added in 35 days
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-base font-sans font-medium text-[#F5F7FA] tabular-nums pt-1">
              <span>74 meetings booked</span>
              <span aria-hidden="true" className="text-[#263449]">·</span>
              <span className="text-[#27D9A1]">19 paying clients</span>
              <span aria-hidden="true" className="text-[#263449]">·</span>
              <span className="text-[#A0AEC0]">35 days</span>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5 lg:pl-10 lg:border-l border-[#1B2738]">
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F5F7FA]">
              {featured.clientType}
            </h3>
            <p className="font-sans text-base text-[#BFC9D8] leading-[1.7]">
              In 35 days, we ran focused LinkedIn outreach for an AI creative marketing agency, filling their calendar with 74 qualified sales calls and bringing in 19 new paying clients.
            </p>
            <Link
              to={`/case-studies/${featured.slug}`}
              className="inline-flex items-center gap-1.5 min-h-[44px] font-sans text-base font-medium text-[#4295FF] hover:text-[#F5F7FA] transition-colors"
            >
              <span>Read Full Case Study</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        {/* Compact Seamless Right-to-Left Marquee of Other Documented Outcomes (Excludes #05) */}
        <div className="pt-8 border-t border-[#1B2738] space-y-5">
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-display text-lg font-medium text-[#D7E0EC]">
              More documented client outcomes
            </h3>

            {!prefersReduced && (
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? "Play client outcomes carousel" : "Pause client outcomes carousel"}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 text-sm font-sans text-[#BFC9D8] hover:text-[#F5F7FA] transition-colors rounded-lg border border-[#1B2738] bg-[#0B121E] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4295FF]"
              >
                {isPaused ? <Play size={14} /> : <Pause size={14} />}
                <span>{isPaused ? "Play" : "Pause"}</span>
              </button>
            )}
          </div>

          <div
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => {
              setIsHovering(false);
              if (dragStateRef.current.active) handlePointerEnd();
            }}
            onFocusCapture={() => setIsFocused(true)}
            onBlurCapture={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setIsFocused(false);
              }
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            className="relative overflow-hidden select-none cursor-grab active:cursor-grabbing"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-[#05080F] to-transparent z-10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-[#05080F] to-transparent z-10"
            />

            <div
              ref={trackRef}
              className={`flex items-stretch gap-5 ${
                prefersReduced ? "overflow-x-auto pb-2" : "w-max will-change-transform"
              }`}
            >
              {renderOutcomeSet(false)}
              {!prefersReduced && renderOutcomeSet(true)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

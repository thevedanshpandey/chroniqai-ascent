import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, BadgeCheck, CheckCircle2, Pause, Play, Star } from "lucide-react";
import { REAL_CASE_STUDIES, type CaseStudyItem } from "@/data/caseStudies";

interface MetricDef {
  target: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  sublabel: string;
  accent?: boolean;
}

const PROOF_METRICS: MetricDef[] = [
  {
    target: 2.64,
    decimals: 2,
    prefix: "$",
    suffix: "M+",
    label: "Net Client ARR",
    sublabel: "Annualized recurring client revenue",
  },
  {
    target: 1500,
    prefix: "",
    suffix: "+",
    label: "Meetings Booked",
    sublabel: "Sales-ready founder conversations",
    accent: true,
  },
  {
    target: 58,
    prefix: "",
    suffix: "",
    label: "Closed Retainers",
    sublabel: "Signed in 18 to 45 day sprints",
  },
  {
    target: 45,
    prefix: "",
    suffix: "+",
    label: "B2B Partners",
    sublabel: "Agencies, SaaS & advisory firms",
  },
];

// Curated marquee order using only verified records from REAL_CASE_STUDIES
const MARQUEE_ORDER = ["05", "07", "06", "04", "01", "03", "08", "02"];
const MARQUEE_ITEMS = MARQUEE_ORDER.map((num) =>
  REAL_CASE_STUDIES.find((c) => c.number === num)
).filter((item): item is CaseStudyItem => Boolean(item));

function parseRevenueParts(cs: CaseStudyItem): { amount: string; typeLabel: string } {
  const match = cs.revenueOutcome.match(/^(\+?\$[\d,.]+K?M?)\s+(.+)$/i);
  if (!match) {
    return { amount: cs.revenueOutcome, typeLabel: cs.revenueType };
  }
  const amount = match[1];
  const rawSuffix = match[2].trim();
  const typeLabel =
    rawSuffix === "New MRR"
      ? "New Monthly Recurring Revenue"
      : cs.revenueType === "Record Recurring Client Revenue"
        ? "New Recurring Client Revenue"
        : cs.revenueType;

  return { amount, typeLabel };
}

function AnimatedStat({
  metric,
  started,
  className = "",
}: {
  metric: MetricDef;
  started: boolean;
  className?: string;
}) {
  const [displayValue, setDisplayValue] = useState(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return metric.target;
    }
    return 0;
  });

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setDisplayValue(metric.target);
      return;
    }
    if (!started) {
      return;
    }

    let rafId = 0;
    const duration = 1050;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setDisplayValue(metric.target * eased);
      if (elapsed < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(metric.target);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [started, metric.target]);

  const formatted = metric.decimals
    ? displayValue.toFixed(metric.decimals)
    : Math.round(displayValue).toLocaleString();

  return (
    <div className={`space-y-2 text-center ${className}`}>
      <div
        className={`font-display font-semibold tracking-[-0.03em] leading-none tabular-nums ${
          metric.accent ? "text-[#4295FF]" : "text-[#F5F7FA]"
        }`}
        style={{ fontSize: "clamp(2rem, 3.7vw, 3.35rem)" }}
      >
        {metric.prefix}
        {formatted}
        {metric.suffix}
      </div>
      <div className="font-sans text-sm sm:text-[15px] font-medium text-[#F5F7FA]">
        {metric.label}
      </div>
      <div className="font-sans text-xs text-[#8A99AD]">
        {metric.sublabel}
      </div>
    </div>
  );
}

export function GlobalCredibilitySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const firstSetRef = useRef<HTMLDivElement | null>(null);

  const [hasAnimated, setHasAnimated] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [userPaused, setUserPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [focusPaused, setFocusPaused] = useState(false);

  const offsetRef = useRef(0);
  const setWidthRef = useRef(0);
  const draggingRef = useRef(false);
  const dragMovedRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);
  const resumeTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const countObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasAnimated(true);
          countObserver.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    countObserver.observe(el);

    const visObserver = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    visObserver.observe(el);

    return () => {
      countObserver.disconnect();
      visObserver.disconnect();
    };
  }, []);

  // Measure single marquee set width accurately for seamless infinite wrap
  useEffect(() => {
    const measure = () => {
      if (firstSetRef.current) {
        setWidthRef.current = firstSetRef.current.getBoundingClientRect().width;
      }
    };
    measure();
    window.addEventListener("resize", measure, { passive: true });
    return () => window.removeEventListener("resize", measure);
  }, []);

  // Smooth right-to-left RAF marquee (~27px/sec) with zero-reset wrap + drag/keyboard support
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let rafId = 0;
    let lastTime = performance.now();

    const applyTransform = () => {
      const width = setWidthRef.current;
      if (width > 0) {
        offsetRef.current = ((offsetRef.current % width) + width) % width;
      }
      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(-${offsetRef.current.toFixed(2)}px, 0, 0)`;
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const paused = userPaused || hoverPaused || focusPaused || draggingRef.current || !isVisible;
      if (!paused && setWidthRef.current > 0) {
        offsetRef.current += dt * 27;
        applyTransform();
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [userPaused, hoverPaused, focusPaused, isVisible]);

  const shiftMarqueeBy = (deltaPx: number) => {
    const width = setWidthRef.current;
    let next = offsetRef.current + deltaPx;
    if (width > 0) {
      next = ((next % width) + width) % width;
    }
    offsetRef.current = next;
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(-${offsetRef.current.toFixed(2)}px, 0, 0)`;
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (resumeTimeoutRef.current) {
      window.clearTimeout(resumeTimeoutRef.current);
      resumeTimeoutRef.current = null;
    }
    draggingRef.current = true;
    dragMovedRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartOffsetRef.current = offsetRef.current;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 6) {
      dragMovedRef.current = true;
    }
    const width = setWidthRef.current;
    let next = dragStartOffsetRef.current - dx;
    if (width > 0) {
      next = ((next % width) + width) % width;
    }
    offsetRef.current = next;
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(-${offsetRef.current.toFixed(2)}px, 0, 0)`;
    }
  };

  const handlePointerEnd = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (dragMovedRef.current) {
      setHoverPaused(true);
      resumeTimeoutRef.current = window.setTimeout(() => {
        setHoverPaused(false);
        dragMovedRef.current = false;
      }, 1800);
    }
  };

  const renderCardSet = (isClone: boolean) => (
    <div
      ref={isClone ? undefined : firstSetRef}
      aria-hidden={isClone}
      className="flex shrink-0 items-stretch gap-4 pr-4"
    >
      {MARQUEE_ITEMS.map((cs) => {
        const { amount, typeLabel } = parseRevenueParts(cs);
        const hasFiveStarReview = cs.rating === 5;

        return (
          <Link
            key={`${isClone ? "clone" : "orig"}-${cs.slug}`}
            to={`/case-studies/${cs.slug}`}
            tabIndex={isClone ? -1 : 0}
            onClick={(e) => {
              if (dragMovedRef.current) {
                e.preventDefault();
              }
            }}
            className="group w-[256px] sm:w-[280px] shrink-0 rounded-2xl border border-[#1B2738] bg-[#0B121E]/95 p-4 sm:p-5 flex flex-col justify-between gap-4 transition-colors duration-200 hover:border-[#4295FF]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4295FF]"
          >
            <div className="space-y-3">
              {/* Top Row: 5 Filled #F59E0B Stars (only when genuine rating === 5) or Verified Indicator */}
              <div className="flex items-center justify-between gap-2">
                {hasFiveStarReview ? (
                  <div
                    className="flex items-center gap-1"
                    aria-label="5 out of 5 client rating"
                  >
                    {[0, 1, 2, 3, 4].map((starIdx) => (
                      <Star
                        key={starIdx}
                        className="w-[17px] h-[17px] sm:w-5 sm:h-5 text-[#F59E0B] fill-[#F59E0B] shrink-0"
                      />
                    ))}
                  </div>
                ) : (
                  <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#27D9A1]">
                    <CheckCircle2 size={13} className="shrink-0" />
                    <span>Documented outcome</span>
                  </div>
                )}

                <ArrowUpRight
                  size={15}
                  className="text-[#8A99AD] group-hover:text-[#4295FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                />
              </div>

              {/* Client Industry */}
              <div className="font-display text-[15px] font-medium text-[#F5F7FA] truncate">
                {cs.clientType}
              </div>

              {/* Dominant Revenue Amount & Type Label */}
              <div>
                <div className="font-display text-[30px] sm:text-[32px] font-semibold tracking-tight leading-none text-[#4295FF] tabular-nums whitespace-nowrap">
                  {amount}
                </div>
                <div className="font-sans text-xs text-[#9FB0C7] mt-1.5 truncate">
                  {typeLabel}
                </div>
              </div>
            </div>

            {/* Campaign Duration */}
            <div className="pt-3 border-t border-[#1B2738]/85 flex items-center justify-between gap-3 text-xs tabular-nums">
              <span className="font-sans text-[#8A99AD]">Campaign duration</span>
              <span className="font-medium text-[#F5F7FA]">{cs.duration}</span>
            </div>
          </Link>
        );
      })}
    </div>
  );

  return (
    <section
      ref={sectionRef}
      className="relative py-12 sm:py-24 bg-[#070B13] border-y border-[#1B2738] text-left overflow-hidden"
    >
      {/* Subtle Ambient ChroniqAI Blue Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[340px] bg-[radial-gradient(ellipse_at_top,rgba(0,102,255,0.14)_0%,transparent_72%)]"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10 space-y-10 sm:space-y-14">
        {/* Centered Credibility Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <h2
            className="font-display font-semibold tracking-[-0.03em] leading-[1.1] text-[#F5F7FA] [text-wrap:balance]"
            style={{ fontSize: "clamp(1.75rem, 4vw, 3.35rem)" }}
          >
            Don&apos;t take our word for it.
            <span className="block text-[#4295FF] mt-1">Look at the results.</span>
          </h2>

          <p className="font-sans text-base sm:text-lg text-[#BFC9D8] leading-relaxed max-w-xl mx-auto">
            Real campaigns. Real clients. Measurable business growth.
          </p>

          <div className="pt-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs sm:text-sm font-sans">
            <span className="inline-flex items-center gap-1.5 text-[#A0AEC0]">
              <BadgeCheck size={15} className="text-[#27D9A1] shrink-0" />
              <span>8 documented client case studies</span>
            </span>
            <span aria-hidden="true" className="text-[#2A3950]">·</span>
            <Link
              to="/case-studies"
              className="inline-flex items-center gap-1 font-medium text-[#4295FF] hover:text-[#F5F7FA] transition-colors group whitespace-nowrap"
            >
              <span>Explore full breakdowns</span>
              <ArrowRight
                size={14}
                className="group-hover:translate-x-0.5 transition-transform"
              />
            </Link>
          </div>
        </div>

        {/* Prominent 4-Column Architectural Metrics Strip with Subtle Vertical Dividers */}
        <div className="pt-10 border-t border-[#1B2738] grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-6 lg:gap-x-0 lg:divide-x lg:divide-[#1B2738]">
          {PROOF_METRICS.map((metric) => (
            <AnimatedStat
              key={metric.label}
              metric={metric}
              started={hasAnimated}
              className="lg:px-8"
            />
          ))}
        </div>
      </div>

      {/* Continuous Right-to-Left Documented Outcomes Carousel */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Documented client campaign outcomes"
        className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10 mt-12 sm:mt-14 pt-10 border-t border-[#1B2738]/85 space-y-4"
      >
        <div className="flex items-center justify-between gap-4">
          <span className="font-sans text-xs font-medium text-[#9FB0C7]">
            Verified client campaign results
          </span>
          <button
            type="button"
            onClick={() => setUserPaused((p) => !p)}
            aria-pressed={userPaused}
            aria-label={userPaused ? "Resume scrolling client outcomes" : "Pause scrolling client outcomes"}
            title={userPaused ? "Resume scrolling" : "Pause scrolling"}
            className="min-w-[44px] min-h-[44px] rounded-lg border border-[#1B2738]/80 bg-[#0B121E]/75 inline-flex items-center justify-center text-[#8A99AD] hover:text-[#F5F7FA] hover:border-[#4295FF]/45 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4295FF]"
          >
            {userPaused ? <Play size={15} /> : <Pause size={15} />}
          </button>
        </div>

        <div
          tabIndex={0}
          aria-label="Scrollable client outcomes track. Use left and right arrow keys to browse."
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              shiftMarqueeBy(320);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              shiftMarqueeBy(-320);
            } else if (e.key === " ") {
              e.preventDefault();
              setUserPaused((p) => !p);
            }
          }}
          onMouseEnter={() => setHoverPaused(true)}
          onMouseLeave={() => {
            setHoverPaused(false);
            handlePointerEnd();
          }}
          onFocusCapture={() => setFocusPaused(true)}
          onBlurCapture={() => setFocusPaused(false)}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          className="relative w-full overflow-hidden select-none cursor-grab active:cursor-grabbing touch-pan-y focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4295FF] rounded-2xl"
          style={{
            maskImage:
              "linear-gradient(to right, rgba(0,0,0,0.22) 0%, black 3.5%, black 96.5%, rgba(0,0,0,0.22) 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, rgba(0,0,0,0.22) 0%, black 3.5%, black 96.5%, rgba(0,0,0,0.22) 100%)",
          }}
        >
          <div ref={trackRef} className="flex w-max will-change-transform">
            {renderCardSet(false)}
            {renderCardSet(true)}
          </div>
        </div>
      </div>
    </section>
  );
}

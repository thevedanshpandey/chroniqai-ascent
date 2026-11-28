import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { REAL_CASE_STUDIES } from "@/data/caseStudies";
import { VideoFacade } from "@/components/chroniq/VideoFacade";
import { LuxuryButton } from "@/components/ui/luxury-button";

const FEATURED_STUDY =
  REAL_CASE_STUDIES.find((c) => c.number === "05") ?? REAL_CASE_STUDIES[0];

interface FunnelMetric {
  label: string;
  count: number;
  pct: number;
  tone: "blue" | "teal" | "emerald";
}

const MAX_PROSPECTS = 2859;

const FUNNEL_METRICS: FunnelMetric[] = [
  { label: "Prospects Reached", count: 2859, pct: 100, tone: "blue" },
  { label: "Accepts", count: 1321, pct: (1321 / MAX_PROSPECTS) * 100, tone: "blue" },
  { label: "Replies", count: 166, pct: (166 / MAX_PROSPECTS) * 100, tone: "blue" },
  { label: "Interested", count: 102, pct: (102 / MAX_PROSPECTS) * 100, tone: "blue" },
  { label: "Qualified Conversations", count: 89, pct: (89 / MAX_PROSPECTS) * 100, tone: "blue" },
  { label: "Meetings Booked", count: 74, pct: (74 / MAX_PROSPECTS) * 100, tone: "teal" },
  { label: "Clients Closed", count: 19, pct: (19 / MAX_PROSPECTS) * 100, tone: "emerald" },
];

function useCountUp(
  target: number,
  active: boolean,
  durationMs: number,
  delayMs: number,
  reducedMotion: boolean
): number {
  const [value, setValue] = useState<number>(reducedMotion ? target : 0);

  useEffect(() => {
    if (reducedMotion) {
      setValue(target);
      return;
    }
    if (!active) return;

    let rafId = 0;
    let startTime = 0;

    const timeoutId = window.setTimeout(() => {
      const tick = (now: number) => {
        if (!startTime) startTime = now;
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / durationMs);
        // Smooth cubic ease-out
        const eased = 1 - Math.pow(1 - t, 3);
        setValue(Math.round(target * eased));
        if (t < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setValue(target);
        }
      };
      rafId = requestAnimationFrame(tick);
    }, delayMs);

    return () => {
      window.clearTimeout(timeoutId);
      cancelAnimationFrame(rafId);
    };
  }, [target, active, durationMs, delayMs, reducedMotion]);

  return value;
}

interface FunnelRowProps {
  metric: FunnelMetric;
  index: number;
  active: boolean;
  reducedMotion: boolean;
}

function FunnelRow({ metric, index, active, reducedMotion }: FunnelRowProps) {
  const delaySec = 0.34 + index * 0.12;
  const durationSec = 1.02;
  const animatedCount = useCountUp(
    metric.count,
    active,
    durationSec * 1000,
    delaySec * 1000,
    reducedMotion
  );

  const barGradient =
    metric.tone === "emerald"
      ? "bg-gradient-to-r from-[#10B981] to-[#27D9A1]"
      : metric.tone === "teal"
        ? "bg-gradient-to-r from-[#0066FF] via-[#1CA3B8] to-[#2DD4BF]"
        : "bg-gradient-to-r from-[#0066FF] to-[#4295FF]";

  const markerColor =
    metric.tone === "emerald"
      ? "bg-[#27D9A1]"
      : metric.tone === "teal"
        ? "bg-[#2DD4BF]"
        : "bg-[#4295FF]";

  const valueColor =
    metric.tone === "emerald"
      ? "text-[#27D9A1]"
      : metric.tone === "teal"
        ? "text-[#5EEAD4]"
        : "text-[#F5F7FA]";

  const targetWidth = `${metric.pct.toFixed(2)}%`;

  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between gap-3 text-[13px] sm:text-sm">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-mono text-[11px] text-[#64748B] tabular-nums shrink-0">
            0{index + 1}
          </span>
          <span className="font-sans font-medium text-[#E2E8F0] truncate">
            {metric.label}
          </span>
        </div>

        <span className={`font-display font-semibold tabular-nums shrink-0 ${valueColor}`}>
          <span className="sr-only">{metric.count.toLocaleString()}</span>
          <span aria-hidden="true">
            {(reducedMotion ? metric.count : animatedCount).toLocaleString()}
          </span>
        </span>
      </div>

      {/* Thin rounded track with true proportional bar + subtle endpoint marker */}
      <div className="relative h-[6px] w-full rounded-full bg-[#0C1424]">
        <div className="absolute inset-0 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: reducedMotion ? targetWidth : "0%" }}
            animate={{
              width: active || reducedMotion ? targetWidth : "0%",
            }}
            transition={{
              duration: reducedMotion ? 0 : durationSec,
              delay: reducedMotion ? 0 : delaySec,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={`relative h-full rounded-full ${barGradient}`}
          >
            {!reducedMotion && active && (
              <motion.span
                aria-hidden="true"
                initial={{ x: "-100%", opacity: 0 }}
                animate={{ x: "220%", opacity: [0, 0.55, 0] }}
                transition={{
                  duration: 0.9,
                  delay: delaySec + 0.1,
                  ease: "easeOut",
                }}
                className="pointer-events-none absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-white/45 to-transparent"
              />
            )}
          </motion.div>
        </div>

        {/* Honest proportional endpoint marker so smaller counts remain clearly visible */}
        {metric.pct < 99 && (
          <motion.span
            aria-hidden="true"
            initial={{
              left: reducedMotion ? targetWidth : "0%",
              opacity: reducedMotion ? 0.95 : 0,
            }}
            animate={{
              left: active || reducedMotion ? targetWidth : "0%",
              opacity: active || reducedMotion ? 0.95 : 0,
            }}
            transition={{
              left: {
                duration: reducedMotion ? 0 : durationSec,
                delay: reducedMotion ? 0 : delaySec,
                ease: [0.16, 1, 0.3, 1],
              },
              opacity: {
                duration: 0.25,
                delay: reducedMotion ? 0 : delaySec,
              },
            }}
            className={`pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-[7px] h-[7px] rounded-full ${markerColor} ring-2 ring-[#080F1C]`}
          />
        )}
      </div>
    </div>
  );
}

interface CaseStudyShowcaseSectionProps {
  onOpenAudit?: () => void;
}

export function CaseStudyShowcaseSection({ onOpenAudit }: CaseStudyShowcaseSectionProps) {
  const study = FEATURED_STUDY;
  const cardRef = useRef<HTMLElement | null>(null);
  const prefersReduced = Boolean(useReducedMotion());
  const [hasEntered, setHasEntered] = useState<boolean>(prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      setHasEntered(true);
      return;
    }
    if (hasEntered) return;

    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasEntered, prefersReduced]);

  // Sequence: 1. Card entrance (0ms) -> 2. Main +$45K (120ms) -> 3. Metrics (220ms) -> 4. Funnel bars (340ms + 120ms/bar) -> 5. Final $45,000 (1180ms)
  const heroRevenueK = useCountUp(45, hasEntered, 850, 120, prefersReduced);
  const finalRevenueExact = useCountUp(45000, hasEntered, 1050, 1180, prefersReduced);

  return (
    <section
      id="case-studies"
      className="relative py-10 sm:py-16 bg-[#05080F] text-left scroll-mt-24 overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl space-y-8 sm:space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="font-sans text-xs font-medium tracking-[0.04em] text-[#4295FF]">
              Client Outcomes &amp; Case Studies
            </div>
            <h2
              className="font-display font-semibold tracking-[-0.025em] leading-[1.1] text-[#F5F7FA] [text-wrap:balance]"
              style={{ fontSize: "clamp(1.75rem, 3.3vw, 2.95rem)" }}
            >
              Real campaigns. Documented revenue.
            </h2>
          </div>

          <Link to="/case-studies" className="w-full sm:w-auto shrink-0">
            <LuxuryButton variant="outline" size="default" className="w-full sm:w-auto min-h-[44px]">
              <span>View All 8 Case Studies</span>
              <ArrowRight size={15} />
            </LuxuryButton>
          </Link>
        </div>

        {/* FEATURED CASE STUDY CARD (#05): Compact 42% / 58% Linear-grade showcase */}
        <motion.article
          ref={cardRef}
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={hasEntered || prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="group relative max-w-[1160px] mx-auto rounded-[18px] border border-[#1B2738] bg-[#080F1C]/92 p-4 sm:p-5 lg:p-8 overflow-hidden transition-[border-color,box-shadow] duration-300 lg:hover:border-[#4295FF]/45 lg:hover:shadow-[0_24px_64px_-24px_rgba(0,102,255,0.28)]"
        >
          {/* Ambient Top-Left Subtle Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 -left-12 w-[420px] h-[240px] bg-[radial-gradient(ellipse_at_top_left,rgba(0,102,255,0.12),transparent_72%)] z-0"
          />

          {/* Soft Glass Surface Light Sweep (3.5s sweep, repeats every 13.5s, behind content) */}
          {!prefersReduced && hasEntered && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[18px]"
            >
              <motion.div
                initial={{ x: "-140%" }}
                animate={{ x: ["-140%", "230%", "230%"] }}
                transition={{
                  delay: 2.35,
                  duration: 13.5,
                  times: [0, 0.26, 1],
                  ease: ["easeInOut", "linear"],
                  repeat: Infinity,
                }}
                className="absolute -top-[45%] left-0 w-[44%] h-[190%] rotate-[20deg] opacity-60 md:opacity-100 bg-[linear-gradient(90deg,transparent_0%,rgba(147,197,253,0.03)_28%,rgba(224,242,254,0.06)_50%,rgba(147,197,253,0.03)_72%,transparent_100%)]"
              />
            </div>
          )}

          {/* Subtle Border Edge Illumination synced with light sweep */}
          {!prefersReduced && hasEntered && (
            <div
              aria-hidden="true"
              className="pointer-events-none hidden md:block absolute inset-0 z-0 rounded-[18px] p-[1px] overflow-hidden"
              style={{
                WebkitMask:
                  "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                WebkitMaskComposite: "xor",
                maskComposite: "exclude",
              }}
            >
              <motion.div
                initial={{ x: "-140%" }}
                animate={{ x: ["-140%", "230%", "230%"] }}
                transition={{
                  delay: 2.35,
                  duration: 13.5,
                  times: [0, 0.26, 1],
                  ease: ["easeInOut", "linear"],
                  repeat: Infinity,
                }}
                className="w-[45%] h-full bg-[linear-gradient(90deg,transparent_0%,rgba(147,197,253,0.22)_50%,transparent_100%)]"
              />
            </div>
          )}

          {/* 42% / 58% Two-Column Layout on Desktop, Cleanly Stacked on Mobile */}
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-9">
            {/* LEFT COLUMN (42%): Client Outcome & Key Revenue Metric */}
            <div className="w-full lg:w-[42%] flex flex-col justify-between gap-4 sm:gap-5">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium text-[#27D9A1]">
                  <CheckCircle2 size={14} className="shrink-0" />
                  <span>Featured Case Study #{study.number} · {study.duration}</span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F5F7FA] leading-snug">
                  {study.clientType}
                </h3>

                {/* Dominant Revenue Figure */}
                <div className="pt-1">
                  <div className="font-display font-semibold tracking-[-0.03em] leading-none text-[#4295FF] tabular-nums text-[38px] sm:text-[42px] lg:text-[56px]">
                    <span className="sr-only">+$45K</span>
                    <span aria-hidden="true">
                      +${prefersReduced ? 45 : heroRevenueK}K
                    </span>
                  </div>
                  <div className="font-sans text-sm sm:text-base font-medium text-[#9FB0C7] mt-1.5">
                    New Recurring Client Revenue
                  </div>
                </div>
              </div>

              {/* Supporting Metrics & Short Summary */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                animate={hasEntered || prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                transition={{
                  duration: 0.4,
                  delay: prefersReduced ? 0 : 0.22,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="space-y-3 pt-3 border-t border-[#1B2738]"
              >
                <div className="font-display text-sm sm:text-base font-medium text-[#F5F7FA] tabular-nums">
                  74 Meetings Booked <span aria-hidden="true" className="text-[#475569] mx-1.5">·</span>{" "}
                  <span className="text-[#27D9A1]">19 Paying Clients</span>
                </div>

                <p className="font-sans text-sm sm:text-base text-[#BFC9D8] leading-relaxed">
                  19 paying clients acquired in 35 days through managed LinkedIn outreach.
                </p>

                <div className="pt-0.5">
                  <Link
                    to={`/case-studies/${study.slug}`}
                    className="inline-flex items-center gap-1.5 min-h-[44px] font-sans text-sm sm:text-[15px] font-medium text-[#4295FF] hover:text-[#F5F7FA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4295FF] rounded-sm"
                  >
                    <span>Read Complete AI Creative Agency Case Study</span>
                    <ArrowUpRight size={15} />
                  </Link>
                </div>
              </motion.div>
            </div>

            {/* RIGHT COLUMN (58%): Animated Proportional Conversion Funnel */}
            <div className="w-full lg:w-[58%] pt-5 border-t lg:pt-0 lg:border-t-0 lg:border-l border-[#1B2738] lg:pl-9 space-y-4">
              <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#1B2738]">
                <h4 className="font-display text-base sm:text-lg font-semibold text-[#F5F7FA]">
                  From Cold Prospects to Paying Clients
                </h4>
                <span className="font-sans text-xs text-[#8A99AD] shrink-0">
                  35-day campaign
                </span>
              </div>

              <div className="space-y-2.5">
                {FUNNEL_METRICS.map((metric, idx) => (
                  <FunnelRow
                    key={metric.label}
                    metric={metric}
                    index={idx}
                    active={hasEntered}
                    reducedMotion={prefersReduced}
                  />
                ))}
              </div>

              {/* Separate Highlighted Monetary Outcome */}
              <div className="pt-3 border-t border-[#1B2738] flex flex-wrap items-center justify-between gap-2">
                <span className="font-sans text-sm font-medium text-[#BFC9D8]">
                  New Revenue Outcome
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-xl sm:text-2xl font-semibold text-[#27D9A1] tabular-nums">
                    <span className="sr-only">$45,000</span>
                    <span aria-hidden="true">
                      ${(prefersReduced ? 45000 : finalRevenueExact).toLocaleString()}
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.article>

        {/* COMPACT EDITORIAL VIDEO WALKTHROUGH */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-8 border-t border-[#1B2738]">
          <div className="lg:col-span-6">
            <VideoFacade
              videoId="RpPOG_kULes"
              title="See the system behind the results"
            />
          </div>

          <div className="lg:col-span-6 space-y-5">
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F7FA] leading-tight [text-wrap:balance]">
              See the system behind the results.
            </h3>
            <p className="font-sans text-[15px] sm:text-base text-[#BFC9D8] leading-relaxed max-w-md">
              Discover how our team finds, qualifies and books your next sales opportunities.
            </p>
            {onOpenAudit && (
              <div>
                <LuxuryButton
                  type="button"
                  variant="primary"
                  size="default"
                  onClick={onOpenAudit}
                  className="w-full sm:w-auto min-h-[44px]"
                >
                  <span>Book a Free Strategy Call</span>
                  <ArrowRight size={15} />
                </LuxuryButton>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

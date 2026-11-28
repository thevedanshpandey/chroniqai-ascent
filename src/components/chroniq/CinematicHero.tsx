import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { LuxuryButton } from "@/components/ui/luxury-button";
import { ChroniqBrandLogo } from "@/components/chroniq/ChroniqBrandLogo";
import { GravitySignatureVisual } from "@/components/chroniq/GravitySignatureVisual";

interface CinematicHeroProps {
  onBookStrategyCall: () => void;
}

export function CinematicHero({ onBookStrategyCall }: CinematicHeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-reveal", {
        y: 16,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative pt-20 pb-12 sm:pt-24 sm:pb-18 lg:pt-24 lg:pb-20 overflow-hidden bg-[#05080F] flex items-center"
    >
      {/* Subtle Architectural Coordinate Grid & Atmospheric Illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 tech-grid-bg opacity-45 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[min(1100px,120vw)] h-[520px] bg-[radial-gradient(ellipse_at_50%_20%,rgba(0,102,255,0.22),rgba(66,149,255,0.06)_48%,transparent_72%)]"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Editorial Value Proposition */}
          <div className="lg:col-span-5 space-y-5 text-left">
            <div className="hero-reveal flex items-center gap-2.5">
              <ChroniqBrandLogo
                variant="symbol-svg"
                alt=""
                className="w-4 h-4 shrink-0"
              />
              <span className="font-sans text-xs font-medium tracking-[0.04em] text-[#4295FF]">
                Done-For-You B2B Client Acquisition
              </span>
            </div>

            <h1
              className="hero-reveal font-display font-semibold tracking-[-0.03em] leading-[1.08] text-[#F5F7FA] [text-wrap:balance]"
              style={{ fontSize: "clamp(2rem, 3.45vw, 3.45rem)" }}
            >
              Predictable Revenue.{" "}
              <span className="block text-platinum-gradient">
                Engineered by
                <br className="hidden lg:inline" /> Gravity.
              </span>
            </h1>

            <p className="hero-reveal font-sans text-base sm:text-lg text-[#BFC9D8] leading-[1.65] max-w-lg">
              Our team builds and manages your client acquisition system end-to-end—reaching right-fit buyers and placing qualified sales calls directly onto your calendar.
            </p>

            {/* Visually Dominant Primary CTA + Quiet Secondary Link */}
            <div className="hero-reveal pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <LuxuryButton
                type="button"
                variant="primary"
                size="lg"
                onClick={onBookStrategyCall}
                className="w-full sm:w-auto shadow-[0_12px_36px_-8px_rgba(0,102,255,0.65)]"
              >
                <span>Book a Free Strategy Call</span>
                <ArrowRight size={17} />
              </LuxuryButton>

              <Link
                to="/gravity"
                className="inline-flex items-center justify-center sm:justify-start gap-1.5 px-3 py-2.5 min-h-[44px] font-sans text-sm font-medium text-[#A0AEC0] hover:text-[#F5F7FA] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Gravity</span>
                <ArrowUpRight size={16} />
              </Link>
            </div>

            {/* Quiet Verified Track Record Row */}
            <div className="hero-reveal pt-5 mt-1 border-t border-[#1B2738] grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <div className="font-display text-lg sm:text-2xl font-semibold text-[#F5F7FA] tabular-nums">
                  $2.64M+
                </div>
                <div className="font-sans text-xs text-[#8A99AD] mt-0.5">
                  Net Client ARR
                </div>
              </div>
              <div>
                <div className="font-display text-lg sm:text-2xl font-semibold text-[#4295FF] tabular-nums">
                  1,500+
                </div>
                <div className="font-sans text-xs text-[#8A99AD] mt-0.5">
                  Meetings Booked
                </div>
              </div>
              <div>
                <div className="font-display text-lg sm:text-2xl font-semibold text-[#F5F7FA] tabular-nums">
                  58
                </div>
                <div className="font-sans text-xs text-[#8A99AD] mt-0.5">
                  Closed Retainers
                </div>
              </div>
            </div>
          </div>

          {/* Larger, Higher Multi-Plane 2.5D Spatial Composition */}
          <div className="lg:col-span-7 relative">
            <GravitySignatureVisual />
          </div>
        </div>
      </div>
    </section>
  );
}

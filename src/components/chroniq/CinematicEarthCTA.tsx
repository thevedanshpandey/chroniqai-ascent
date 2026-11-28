import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { LuxuryButton } from "@/components/ui/luxury-button";

interface CinematicEarthCTAProps {
  onOpenAudit: () => void;
}

export function CinematicEarthCTA({ onOpenAudit }: CinematicEarthCTAProps) {
  return (
    <section className="relative py-16 sm:py-36 bg-[#05080F] border-t border-[#1B2738] overflow-hidden text-center">
      {/* Official Orbital Earth Horizon Masked Seamlessly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[76%] overflow-hidden"
      >
        <img
          src="/branding/ChronicAI Over Earth at Night-1.png"
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-bottom opacity-60 scale-[1.06] origin-bottom"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#05080F] via-[#05080F]/60 to-[#05080F]/90" />
      </div>

      {/* Restrained Electric-Blue Orbital Horizon Bloom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2 w-[780px] h-[220px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,102,255,0.22)_0%,transparent_72%)] blur-[56px]"
      />

      {/* Fine Orbital Telemetry Arc */}
      <svg
        viewBox="0 0 1200 320"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-56 opacity-45"
      >
        <defs>
          <linearGradient id="earthArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(66,149,255,0)" />
            <stop offset="50%" stopColor="rgba(66,149,255,0.8)" />
            <stop offset="100%" stopColor="rgba(66,149,255,0)" />
          </linearGradient>
        </defs>
        <path
          d="M -40 300 Q 600 84 1240 300"
          fill="none"
          stroke="url(#earthArcGrad)"
          strokeWidth="1.25"
          strokeDasharray="6 6"
        />
      </svg>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl relative z-10 space-y-6">
        <div className="font-sans text-xs font-medium tracking-[0.04em] text-[#4295FF]">
          Strategy Session &amp; Pipeline Review
        </div>

        <h2
          className="font-display font-semibold tracking-[-0.03em] leading-[1.08] text-[#F5F7FA] [text-wrap:balance]"
          style={{ fontSize: "clamp(1.85rem, 4.5vw, 4.1rem)" }}
        >
          Your Next Client Is Already Out There.
        </h2>

        <p className="font-sans text-base sm:text-lg text-[#A0AEC0] max-w-2xl mx-auto leading-relaxed">
          Book a 45-minute strategy call with Vedansh and Abhay. We&apos;ll review your offer, look at real buyer signals in your market, and walk through what a Gravity setup would look like for your team—no pressure, no obligation.
        </p>

        <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
          <LuxuryButton
            type="button"
            variant="primary"
            size="lg"
            onClick={onOpenAudit}
            className="w-full sm:w-auto"
          >
            <span>Book a Free Strategy Call</span>
            <ArrowRight size={17} />
          </LuxuryButton>

          <Link to="/gravity" className="w-full sm:w-auto">
            <LuxuryButton
              variant="outline"
              size="lg"
              className="w-full sm:w-auto"
            >
              <span>Explore Gravity</span>
              <ArrowUpRight size={16} />
            </LuxuryButton>
          </Link>
        </div>
      </div>
    </section>
  );
}

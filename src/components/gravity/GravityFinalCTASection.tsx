import { ArrowRight } from "lucide-react";
import { LuxuryButton } from "@/components/ui/luxury-button";
import { FORM_LINK } from "@/components/modals/AuditModal";

interface GravityFinalCTASectionProps {
  onBookStrategyCall: () => void;
}

export function GravityFinalCTASection({ onBookStrategyCall }: GravityFinalCTASectionProps) {
  return (
    <section
      id="strategy-call"
      className="relative py-16 sm:py-32 bg-[#05080F] border-t border-[#1B2738] overflow-hidden text-center"
    >
      {/* Restrained Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[760px] h-[340px] bg-[radial-gradient(ellipse_at_center,rgba(0,102,255,0.18)_0%,rgba(66,149,255,0.05)_46%,transparent_72%)]"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl relative z-10 space-y-6">
        <div className="font-sans text-xs sm:text-sm font-medium text-[#4295FF]">
          Free Strategy Call
        </div>

        <h2
          className="font-display font-semibold tracking-[-0.03em] leading-[1.08] text-[#F5F7FA] [text-wrap:balance]"
          style={{ fontSize: "clamp(1.85rem, 4.2vw, 3.7rem)" }}
        >
          Ready to stop chasing clients?
        </h2>

        <p className="font-sans text-[15px] sm:text-lg text-[#BFC9D8] max-w-2xl mx-auto leading-relaxed">
          Speak directly with our founders. We&apos;ll review your offer, understand your current challenges and show you how Gravity could work for your business.
        </p>

        {/* Primary CTA */}
        <div className="pt-4 flex justify-center">
          <a
            href={FORM_LINK}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              if (FORM_LINK.includes("placeholder")) {
                e.preventDefault();
                onBookStrategyCall();
              }
            }}
            className="w-full sm:w-auto"
          >
            <LuxuryButton
              variant="primary"
              size="lg"
              className="w-full sm:w-auto min-h-[48px] shadow-[0_12px_36px_-8px_rgba(0,102,255,0.65)]"
            >
              <span>Book a Free Strategy Call</span>
              <ArrowRight size={17} />
            </LuxuryButton>
          </a>
        </div>
      </div>
    </section>
  );
}

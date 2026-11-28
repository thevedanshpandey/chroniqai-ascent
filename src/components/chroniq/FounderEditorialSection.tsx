import { Linkedin } from "lucide-react";

export function FounderEditorialSection() {
  return (
    <section
      id="founder-story"
      className="relative py-12 sm:py-24 bg-[#05080F] text-left scroll-mt-24 overflow-hidden"
    >
      {/* Subtle Ambient Backlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-[8%] -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(0,102,255,0.14)_0%,transparent_70%)] blur-[72px]"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Warm, Human Accountable Operators Story */}
          <div className="lg:col-span-5 space-y-6 order-2 lg:order-1">
            <div className="space-y-3">
              <div className="font-sans text-xs font-medium tracking-[0.04em] text-[#4295FF]">
                Who You&apos;ll Work With
              </div>
              <h2
                className="font-display font-semibold tracking-[-0.025em] leading-[1.1] text-[#F5F7FA] [text-wrap:balance]"
                style={{ fontSize: "clamp(1.75rem, 3.4vw, 3.1rem)" }}
              >
                Built by founders who needed this system first.
              </h2>
            </div>

            <blockquote className="font-display text-lg sm:text-xl font-medium text-[#F5F7FA] leading-snug">
              &ldquo;Before offering Gravity to a single client, we built and ran it for our own agency—booking nearly 300 qualified meetings in 90 days.&rdquo;
            </blockquote>

            <p className="font-sans text-base text-[#BFC9D8] leading-[1.7]">
              We started ChroniqAI after experiencing firsthand how unpredictable word-of-mouth referrals and generic cold outreach can be. Today, every partner works directly with us—never handed off to junior account managers.
            </p>

            {/* Founder-Specific Accountability Row */}
            <div className="grid grid-cols-2 gap-6 pt-5 border-t border-[#1B2738]">
              <div>
                <div className="font-display text-2xl sm:text-3xl font-semibold text-[#4295FF] tabular-nums">
                  ~300
                </div>
                <div className="font-sans text-xs text-[#A0AEC0] mt-0.5">
                  Own meetings booked in 90 days
                </div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F7FA]">
                  Direct Access
                </div>
                <div className="font-sans text-xs text-[#A0AEC0] mt-0.5">
                  Work straight with both co-founders
                </div>
              </div>
            </div>

            {/* Verified Founder LinkedIn Profiles */}
            <div className="pt-1 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs font-sans text-[#BFC9D8]">
              <a
                href="https://www.linkedin.com/in/vedansh-pandey/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] hover:text-[#F5F7FA] transition-colors"
              >
                <Linkedin size={14} className="text-[#4295FF]" />
                <span>Vedansh Pandey · Co-Founder</span>
              </a>
              <span aria-hidden="true" className="hidden sm:inline text-[#1B2738]">·</span>
              <a
                href="https://www.linkedin.com/in/abhayrawat15/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] hover:text-[#F5F7FA] transition-colors"
              >
                <Linkedin size={14} className="text-[#4295FF]" />
                <span>Abhay Rawat · Co-Founder</span>
              </a>
            </div>
          </div>

          {/* Official Unaltered ChroniqAI Founders Portrait (1672x941 Preserved Uncropped) */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="relative rounded-2xl overflow-hidden border border-[#1B2738] bg-[#080D16] shadow-[0_32px_72px_-20px_rgba(0,0,0,0.9)]">
              <div className="aspect-[1672/941] w-full">
                <img
                  src="/branding/ChroniqAI%20Founders.png"
                  alt="Abhay Rawat and Vedansh Pandey, Co-Founders of ChroniqAI"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

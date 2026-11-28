import { CheckCircle2, X } from "lucide-react";

const COMPARISON_ROWS = [
  {
    area: "How prospects are selected",
    usual: "Bulk scraped lists sorted by loose job titles",
    gravity: "Right-fit buyers selected around active business needs",
  },
  {
    area: "Message tone & quality",
    usual: "Obvious copy-paste templates sent from generic scripts",
    gravity: "Thoughtful 1-to-1 outreach written in your authentic founder voice",
  },
  {
    area: "Account management",
    usual: "Aggressive automation spikes from a single personal profile",
    gravity: "Gradual warm-up and conservative daily pacing across 2+ profiles",
  },
  {
    area: "Reply & follow-up speed",
    usual: "Inboxes checked occasionally while interested leads cool off",
    gravity: "Replies handled rapidly and guided smoothly onto your calendar",
  },
  {
    area: "Your weekly time needed",
    usual: "Hours spent rewriting copy, reviewing lists, and chasing reps",
    gravity: "~30 minutes a week for feedback plus showing up to booked calls",
  },
];

export function WhyGravityDifferentSection() {
  return (
    <section
      id="why-different"
      className="relative py-10 sm:py-24 bg-[#080D16] border-y border-[#1B2738] text-left scroll-mt-24 overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl space-y-6 sm:space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8 items-end">
          <div className="lg:col-span-8 space-y-2 sm:space-y-3">
            <div className="font-sans text-xs font-medium tracking-[0.04em] text-[#4295FF]">
              Why Gravity Is Different
            </div>
            <h2
              className="font-display font-semibold tracking-[-0.025em] leading-[1.1] text-[#F5F7FA] [text-wrap:balance]"
              style={{ fontSize: "clamp(1.65rem, 3.4vw, 3.1rem)" }}
            >
              You focus on closing. We handle the acquisition process before the call.
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="font-sans text-sm sm:text-base text-[#BFC9D8] leading-relaxed">
              This is not software you have to learn or manage. Our team builds, runs, and refines the entire client acquisition operation for you.
            </p>
          </div>
        </div>

        {/* Desktop Open Hairline Comparison Matrix */}
        <div className="hidden md:block">
          <div className="grid grid-cols-12 border-b border-[#1B2738] pb-3.5 text-xs font-sans text-[#8A99AD]">
            <div className="col-span-3 pr-4 font-medium">Dimension</div>
            <div className="col-span-4 px-5 font-medium">Typical Lead Gen Agencies</div>
            <div className="col-span-5 pl-6 font-semibold text-[#4295FF]">
              ChroniqAI Gravity
            </div>
          </div>

          <div className="divide-y divide-[#1B2738]">
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.area}
                className="grid grid-cols-12 items-stretch transition-colors hover:bg-[#0C1320]/35"
              >
                <div className="col-span-3 py-5 pr-4 font-display text-sm font-medium text-[#F5F7FA] flex items-center">
                  {row.area}
                </div>
                <div className="col-span-4 py-5 px-5 text-sm text-[#8A99AD] flex items-start gap-2.5">
                  <X size={15} className="text-[#8A99AD] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{row.usual}</span>
                </div>
                <div className="col-span-5 py-5 pl-6 pr-4 text-sm text-[#F5F7FA] bg-gradient-to-r from-[#0066FF]/[0.09] via-[#0066FF]/[0.05] to-transparent flex items-start gap-2.5">
                  <CheckCircle2 size={15} className="text-[#27D9A1] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{row.gravity}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Compact Scannable Comparison List (All 5 Rows Visible Without Long Scroll) */}
        <div className="md:hidden rounded-2xl border border-[#1B2738] bg-[#0C1320]/65 divide-y divide-[#1B2738]">
          {COMPARISON_ROWS.map((row) => (
            <div key={row.area} className="p-3.5 space-y-1.5">
              <div className="font-display text-xs font-semibold uppercase tracking-wide text-[#4295FF]">
                {row.area}
              </div>
              <div className="flex items-start gap-2 text-xs text-[#8A99AD] leading-snug">
                <X size={13} className="text-[#8A99AD] shrink-0 mt-0.5" />
                <span>{row.usual}</span>
              </div>
              <div className="flex items-start gap-2 text-[13px] text-[#F5F7FA] leading-snug font-medium">
                <CheckCircle2 size={14} className="text-[#27D9A1] shrink-0 mt-0.5" />
                <span>{row.gravity}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

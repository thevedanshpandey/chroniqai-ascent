import { CheckCircle2, ShieldCheck } from "lucide-react";

const PILLARS = [
  {
    title: "Agreed meeting targets",
    desc: "Before your campaign starts, we agree on a realistic monthly target of qualified sales calls for your offer and team.",
  },
  {
    title: "Clear qualification criteria",
    desc: "A call only counts toward your target when the prospect matches your buyer criteria and wants to discuss working together.",
  },
  {
    title: "Transparent reporting",
    desc: "You receive simple weekly updates showing outreach activity, prospect replies and confirmed calls placed on your calendar.",
  },
  {
    title: "No-show handling",
    desc: "If a confirmed prospect does not attend a scheduled call, we handle it under our agreed campaign terms and follow up to rebook rather than counting it unfairly.",
  },
];

export function GravityCommitmentSection() {
  return (
    <section
      id="commitment"
      className="relative py-12 sm:py-28 bg-[#080D16] border-y border-[#1B2738] text-left scroll-mt-24 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 w-[520px] h-[420px] bg-[radial-gradient(circle_at_25%_50%,rgba(0,102,255,0.12),transparent_70%)]"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10 space-y-10 sm:space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#4295FF]">
              <ShieldCheck size={17} />
              <span>The Gravity Guarantee</span>
            </div>
            <h2
              className="font-display font-semibold tracking-[-0.025em] leading-[1.1] text-[#F5F7FA] [text-wrap:balance]"
              style={{ fontSize: "clamp(1.75rem, 3.5vw, 3.15rem)" }}
            >
              We stay accountable to your results.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="font-sans text-[15px] sm:text-base text-[#BFC9D8] leading-relaxed">
              You shouldn&apos;t pay retainers without clear accountability. Here is how we measure, protect and stand behind your campaign.
            </p>
          </div>
        </div>

        {/* Clean 2x2 Editorial Accountability Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-y border-[#1B2738] divide-y md:divide-y-0 md:divide-x divide-[#1B2738]">
          {PILLARS.map((item, idx) => (
            <div
              key={item.title}
              className={`py-7 sm:py-8 ${idx % 2 === 0 ? "md:pr-10" : "md:pl-10"} ${
                idx >= 2 ? "md:border-t md:border-[#1B2738]" : ""
              } space-y-2.5`}
            >
              <div className="flex items-center gap-2.5">
                <CheckCircle2 size={17} className="text-[#27D9A1] shrink-0" />
                <h3 className="font-display text-lg font-semibold text-[#F5F7FA]">
                  {item.title}
                </h3>
              </div>
              <p className="font-sans text-base text-[#BFC9D8] leading-relaxed pl-6">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Next-Month-Free Arrangement + Honest Terms Note */}
        <div className="rounded-xl border border-[#1B2738] bg-[#0B121F]/80 p-6 sm:p-7 space-y-2.5">
          <div className="font-display text-lg font-semibold text-[#F5F7FA]">
            Next-month-free arrangement
          </div>
          <p className="font-sans text-base text-[#BFC9D8] leading-relaxed">
            If we miss the agreed minimum number of qualified meetings in a qualifying month, we continue running your campaign the following month at no management fee until those remaining meetings are delivered.
          </p>
          <p className="font-sans text-sm text-[#8A99AD] leading-relaxed pt-1">
            We use conservative daily activity and natural pacing across two or more authorised team profiles to respect LinkedIn rules. Because no external team controls platform policies or your internal sales closing process, revenue outcomes depend on your offer and follow-through on calls.
          </p>
        </div>
      </div>
    </section>
  );
}

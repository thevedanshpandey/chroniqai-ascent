import { Linkedin } from "lucide-react";

const FOUNDERS = [
  {
    name: "Vedansh Pandey",
    role: "Founder & CEO",
    linkedin: "https://www.linkedin.com/in/vedansh-pandey/",
  },
  {
    name: "Abhay Rawat",
    role: "Co-Founder",
    linkedin: "https://www.linkedin.com/in/abhayrawat15/",
  },
];

export function GravityFoundersSection() {
  return (
    <section
      id="founders"
      className="relative py-12 sm:py-28 bg-[#05080F] text-left scroll-mt-24 overflow-hidden"
    >
      {/* Subtle Electric-Blue Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-[6%] -translate-y-1/2 w-[520px] h-[420px] bg-[radial-gradient(circle,rgba(0,102,255,0.12)_0%,transparent_72%)]"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          {/* Left: Concise Human Origin Story & Direct Accountability */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6 order-2 lg:order-1">
            <div className="space-y-3">
              <div className="font-sans text-xs sm:text-sm font-medium text-[#4295FF]">
                Meet the Founders
              </div>
              <h2
                className="font-display font-semibold tracking-[-0.025em] leading-[1.1] text-[#F5F7FA] [text-wrap:balance]"
                style={{ fontSize: "clamp(1.75rem, 3.4vw, 3.1rem)" }}
              >
                Built by founders. For founders.
              </h2>
            </div>

            <blockquote className="font-display text-lg sm:text-xl font-medium text-[#F5F7FA] leading-snug">
              &ldquo;Before offering Gravity to a single client, we built and used it ourselves—booking nearly 300 qualified calls in 90 days.&rdquo;
            </blockquote>

            <p className="font-sans text-base text-[#BFC9D8] leading-[1.7]">
              We saw firsthand how unreliable referrals and generic cold outreach can be. So we created a process we could stand behind with our own name. Every Gravity campaign is guided directly by us—never handed off to junior account managers.
            </p>

            {/* Founders Identity & Direct LinkedIn Links */}
            <div className="pt-5 border-t border-[#1B2738] grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FOUNDERS.map((founder) => (
                <a
                  key={founder.name}
                  href={founder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group min-h-[56px] rounded-xl border border-[#1B2738] bg-[#0B121F]/90 p-4 flex items-center justify-between gap-3 hover:border-[#4295FF]/55 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4295FF]"
                >
                  <div>
                    <div className="font-display text-base font-semibold text-[#F5F7FA] group-hover:text-[#4295FF] transition-colors">
                      {founder.name}
                    </div>
                    <div className="font-sans text-sm text-[#9FB0C7] mt-0.5">
                      {founder.role}
                    </div>
                  </div>
                  <span className="w-9 h-9 rounded-lg bg-[#0066FF]/12 border border-[#4295FF]/25 flex items-center justify-center text-[#4295FF] group-hover:bg-[#0066FF]/22 transition-colors shrink-0">
                    <Linkedin size={16} />
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Right: Official Uncropped Founders Portrait */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="relative rounded-2xl overflow-hidden border border-[#1B2738] bg-[#080D16] shadow-[0_32px_72px_-20px_rgba(0,0,0,0.9)]">
              <div className="aspect-[1672/941] w-full">
                <img
                  src="/branding/ChroniqAI%20Founders.png"
                  alt="Vedansh Pandey and Abhay Rawat, Co-Founders of ChroniqAI"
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

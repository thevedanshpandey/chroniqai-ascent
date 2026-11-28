import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface DeliverableItem {
  num: string;
  title: string;
  summary: string;
  detail: string;
}

const DELIVERABLES: DeliverableItem[] = [
  {
    num: "01",
    title: "Ideal client research",
    summary:
      "We build focused lists of decision-makers who match your offer, deal size and target market.",
    detail:
      "Every prospect is checked before outreach starts so you only spend time speaking with people you can genuinely help.",
  },
  {
    num: "02",
    title: "LinkedIn profile optimisation",
    summary:
      "We sharpen your founder and team profiles so prospects immediately understand what you do.",
    detail:
      "Clear positioning builds credibility the moment a buyer looks at who sent the message.",
  },
  {
    num: "03",
    title: "Personalised outreach",
    summary:
      "We write grounded, one-to-one messages in your natural voice instead of sending generic templates.",
    detail:
      "Messages open a real business conversation rather than sounding like automated outreach.",
  },
  {
    num: "04",
    title: "Conversation management",
    summary:
      "Our team responds promptly when prospects reply, answers questions and keeps discussions moving.",
    detail:
      "Interested buyers get timely, thoughtful replies instead of waiting days in a busy inbox.",
  },
  {
    num: "05",
    title: "Follow-ups and nurturing",
    summary:
      "We follow up steadily over time so busy founders stay engaged until they are ready to speak.",
    detail:
      "Many booked calls come from patient, polite follow-ups rather than a single first message.",
  },
  {
    num: "06",
    title: "Qualified meeting booking",
    summary:
      "We confirm fit and genuine interest before placing a sales call directly onto your calendar.",
    detail:
      "You join every call knowing who the buyer is and what they are looking to solve.",
  },
  {
    num: "07",
    title: "Weekly reporting and optimisation",
    summary:
      "You get clear weekly updates on outreach progress and we keep refining what brings the best replies.",
    detail:
      "Messaging and targeting improve each week based on real replies and booked calls.",
  },
];

export function GravityDeliverablesSection() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const prefersReduced = useReducedMotion();

  const progressPct = ((activeIdx + 1) / DELIVERABLES.length) * 100;

  return (
    <section
      id="deliverables"
      className="relative py-12 sm:py-28 bg-[#080D16] border-y border-[#1B2738] text-left scroll-mt-24"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Editorial Summary */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <div className="space-y-3">
              <div className="font-sans text-xs sm:text-sm font-medium text-[#4295FF]">
                What We Handle For You
              </div>
              <h2
                className="font-display font-semibold tracking-[-0.025em] leading-[1.1] text-[#F5F7FA] [text-wrap:balance]"
                style={{ fontSize: "clamp(1.75rem, 3.5vw, 3.15rem)" }}
              >
                Your outbound team. Without hiring one.
              </h2>
              <p className="font-sans text-[15px] sm:text-base text-[#BFC9D8] leading-[1.7] max-w-md">
                From researching the right buyers to confirming calls on your calendar, our team runs the whole process so you can focus on closing deals and serving clients.
              </p>
            </div>

            {/* Active Deliverable Preview */}
            <div className="pt-6 border-t border-[#1B2738] space-y-3">
              <div className="flex items-center justify-between text-sm font-sans text-[#8A99AD]">
                <span>Included in every campaign</span>
                <span className="font-mono text-[#4295FF] tabular-nums">
                  {DELIVERABLES[activeIdx].num} / 07
                </span>
              </div>
              <motion.div
                key={DELIVERABLES[activeIdx].num}
                initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-1.5"
              >
                <div className="font-display text-lg font-semibold text-[#F5F7FA]">
                  {DELIVERABLES[activeIdx].title}
                </div>
                <p className="font-sans text-base text-[#BFC9D8] leading-relaxed">
                  {DELIVERABLES[activeIdx].detail}
                </p>
              </motion.div>
            </div>
          </div>

          {/* Right Editorial Checklist with Animated Vertical Connecting Rail */}
          <div className="lg:col-span-7 relative pl-5 sm:pl-7">
            {/* Background + Animated Progress Connecting Line */}
            <div
              aria-hidden="true"
              className="absolute left-1.5 sm:left-2 top-6 bottom-6 w-[2px] bg-[#1B2738]"
            />
            <div
              aria-hidden="true"
              className="absolute left-1.5 sm:left-2 top-6 w-[2px] bg-gradient-to-b from-[#4295FF] to-[#27D9A1] transition-all duration-300 ease-out"
              style={{ height: `calc(${progressPct}% - 48px)` }}
            />

            <div className="divide-y divide-[#1B2738] border-y border-[#1B2738]">
              {DELIVERABLES.map((item, idx) => {
                const isActive = activeIdx === idx;
                return (
                  <button
                    key={item.num}
                    type="button"
                    onMouseEnter={() => setActiveIdx(idx)}
                    onFocus={() => setActiveIdx(idx)}
                    onClick={() => setActiveIdx(idx)}
                    className="relative w-full min-h-[56px] py-5 px-2 sm:px-4 text-left flex items-start gap-4 sm:gap-5 transition-colors duration-200 hover:bg-[#0C1320]/45 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4295FF] rounded-sm"
                  >
                    {/* Node dot aligned on rail */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[19px] sm:-left-[25px] top-7 w-3 h-3 rounded-full border-2 transition-colors duration-200 ${
                        isActive
                          ? "bg-[#4295FF] border-[#4295FF] shadow-[0_0_10px_rgba(66,149,255,0.65)]"
                          : idx < activeIdx
                            ? "bg-[#27D9A1] border-[#27D9A1]"
                            : "bg-[#080D16] border-[#263449]"
                      }`}
                    />

                    <span
                      className={`font-mono text-sm pt-0.5 tabular-nums shrink-0 transition-colors duration-200 ${
                        isActive ? "text-[#4295FF]" : "text-[#64748B] group-hover:text-[#9FB0C7]"
                      }`}
                    >
                      {item.num}
                    </span>

                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="flex items-center justify-between gap-3">
                        <h3
                          className={`font-display text-lg font-semibold transition-colors duration-200 ${
                            isActive ? "text-[#F5F7FA]" : "text-[#D7E0EC] group-hover:text-[#F5F7FA]"
                          }`}
                        >
                          {item.title}
                        </h3>
                        <ArrowUpRight
                          size={16}
                          aria-hidden="true"
                          className={`shrink-0 transition-all duration-200 ${
                            isActive
                              ? "text-[#4295FF] translate-x-0.5 -translate-y-0.5 opacity-100"
                              : "text-[#64748B] opacity-0 group-hover:opacity-100"
                          }`}
                        />
                      </div>
                      <p className="font-sans text-[15px] sm:text-base text-[#9FB0C7] leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

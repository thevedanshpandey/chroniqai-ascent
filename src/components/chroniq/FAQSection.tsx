import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, ShieldCheck } from "lucide-react";
import { HOMEPAGE_FAQS } from "@/data/homepageFaqs";

export function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="faq"
      className="relative py-12 sm:py-24 bg-[#080D16] border-t border-[#1B2738] text-left scroll-mt-24"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Header + Subtle Guarantee Callout */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <div className="space-y-3">
              <div className="font-sans text-xs font-medium tracking-[0.04em] text-[#4295FF]">
                Clear Answers
              </div>
              <h2
                className="font-display font-semibold tracking-[-0.025em] leading-[1.1] text-[#F5F7FA] [text-wrap:balance]"
                style={{ fontSize: "clamp(1.75rem, 3.4vw, 3.1rem)" }}
              >
                Common questions from B2B founders.
              </h2>
              <p className="font-sans text-sm sm:text-base text-[#BFC9D8] leading-relaxed">
                Straight answers on how we work, account pacing, realistic timelines, and accountability.
              </p>
            </div>

            <div className="rounded-2xl border border-[#27D9A1]/35 bg-[#0C1320]/85 p-5 space-y-2.5">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#27D9A1]">
                <ShieldCheck size={16} />
                <span>Monthly Meeting Guarantee</span>
              </div>
              <p className="font-sans text-sm text-[#BFC9D8] leading-relaxed">
                Before launching, we align on an agreed minimum number of qualified meetings. If we do not deliver that volume in a month, our team continues running the following month at no charge until every remaining meeting is booked.
              </p>
            </div>
          </div>

          {/* Right Open Hairline Accordion */}
          <div className="lg:col-span-7 divide-y divide-[#1B2738] border-y border-[#1B2738]">
            {HOMEPAGE_FAQS.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full min-h-[52px] py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="font-display text-base sm:text-lg font-medium text-[#F5F7FA] group-hover:text-[#4295FF] transition-colors">
                      {faq.q}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`text-[#8A99AD] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#4295FF]" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-5 pr-6 font-sans text-sm sm:text-base text-[#BFC9D8] leading-relaxed">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

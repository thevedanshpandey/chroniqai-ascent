import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { LuxuryButton } from "@/components/ui/luxury-button";
import { FORM_LINK } from "@/components/modals/AuditModal";
import { GRAVITY_FAQS } from "@/data/gravityFaqs";

interface GravityFAQSectionProps {
  onBookStrategyCall: () => void;
}

export function GravityFAQSection({ onBookStrategyCall }: GravityFAQSectionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="faq"
      className="relative py-12 sm:py-28 bg-[#080D16] border-t border-[#1B2738] text-left scroll-mt-24"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
          {/* Left Sticky Header + Direct Strategy Call CTA */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <div className="space-y-3">
              <div className="font-sans text-xs sm:text-sm font-medium text-[#4295FF]">
                Clear Answers
              </div>
              <h2
                className="font-display font-semibold tracking-[-0.025em] leading-[1.1] text-[#F5F7FA] [text-wrap:balance]"
                style={{ fontSize: "clamp(1.75rem, 3.4vw, 3.1rem)" }}
              >
                Common questions, answered plainly.
              </h2>
              <p className="font-sans text-[15px] sm:text-base text-[#BFC9D8] leading-relaxed max-w-md">
                Everything you need to know about how Gravity works, profile requirements, weekly updates and accountability.
              </p>
            </div>

            <div className="pt-1">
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
                className="block sm:inline-block"
              >
                <LuxuryButton variant="primary" size="lg" className="w-full sm:w-auto min-h-[48px]">
                  <span>Book a Free Strategy Call</span>
                  <ArrowRight size={16} />
                </LuxuryButton>
              </a>
            </div>
          </div>

          {/* Right Single-Open Accessible Accordion */}
          <div className="lg:col-span-7 divide-y divide-[#1B2738] border-y border-[#1B2738]">
            {GRAVITY_FAQS.map((faq, idx) => {
              const isOpen = openIdx === idx;
              const panelId = `gravity-faq-panel-${idx}`;
              const buttonId = `gravity-faq-button-${idx}`;

              return (
                <div key={faq.question}>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="w-full min-h-[56px] py-5 flex items-center justify-between gap-4 text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4295FF] rounded-sm"
                  >
                    <span className="font-display text-base sm:text-lg font-medium text-[#F5F7FA] group-hover:text-[#4295FF] transition-colors">
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`w-8 h-8 rounded-md border flex items-center justify-center shrink-0 transition-colors duration-200 ${
                        isOpen
                          ? "border-[#4295FF]/50 bg-[#0066FF]/12 text-[#4295FF]"
                          : "border-[#1B2738] bg-[#080D16] text-[#8A99AD] group-hover:text-[#F5F7FA]"
                      }`}
                    >
                      {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        key="content"
                        initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-5 pr-8 font-sans text-base text-[#BFC9D8] leading-relaxed">
                          {faq.answer}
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

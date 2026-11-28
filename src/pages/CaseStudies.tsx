import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { PageLayout } from "@/components/layout/PageLayout";
import { SEOHead } from "@/components/seo/SEOHead";
import { BreadcrumbSchema } from "@/components/seo/StructuredData";
import { LuxuryButton } from "@/components/ui/luxury-button";
import { AuditModal } from "@/components/modals/AuditModal";
import { REAL_CASE_STUDIES, type CaseStudyItem } from "@/data/caseStudies";
import { ArrowRight, Calendar, Clock } from "lucide-react";

function extractNumber(raw: string): number {
  const n = Number.parseFloat(raw.split(" ")[0].replace(/,/g, ""));
  return Number.isFinite(n) ? n : 0;
}

function getCaseStudyChartData(cs: CaseStudyItem) {
  return [
    { stage: "Accepts", count: extractNumber(cs.accepts) },
    { stage: "Replies", count: extractNumber(cs.replies) },
    { stage: "Interested", count: extractNumber(cs.interested) },
    { stage: "Qualified", count: extractNumber(cs.qualifiedConversations) },
    { stage: "Meetings", count: extractNumber(cs.meetings) },
    { stage: "Clients", count: extractNumber(cs.clients) },
  ];
}

export default function CaseStudies() {
  const [isAuditModalOpen, setIsAuditModalOpen] = useState(false);

  return (
    <PageLayout>
      <SEOHead
        title="Real Campaigns. Real Results. B2B Case Studies | ChroniqAI Gravity"
        description="Detailed transparency into 8 verified ChroniqAI Gravity B2B LinkedIn outbound campaigns: exact timelines, milestone progressions, and $18K–$45K+ client revenue outcomes."
        canonical="https://chroniqai.com/case-studies"
        keywords="B2B LinkedIn client acquisition case studies, Gravity outbound results, agency lead generation ROI, real outbound campaign timelines"
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://chroniqai.com" },
          { name: "Case Studies", url: "https://chroniqai.com/case-studies" },
        ]}
      />

      <div className="pt-24 pb-16 sm:pt-32 sm:pb-24 relative overflow-hidden text-left">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] hero-gradient pointer-events-none -z-10" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-5 mb-12 sm:mb-16"
          >
            <div className="font-mono text-xs tracking-[0.16em] uppercase text-[#53A8FF]">
              8 Verified Client Acquisition Campaigns
            </div>

            <h1 className="text-[clamp(2rem,4.8vw,3.75rem)] font-display font-semibold text-[#F5F7FA] tracking-tight leading-[1.08]">
              Real Campaigns. Real Results.
              <span className="block text-platinum-gradient mt-2">
                From Strangers → Paying Clients
              </span>
            </h1>

            <p className="text-[15px] sm:text-xl text-[#9CA9BC] font-sans max-w-2xl mx-auto leading-relaxed">
              Detailed transparency into our campaigns: verified funnel volumes, sprint timelines, and client revenue outcomes.
            </p>
          </motion.div>

          {/* 8 Real Case Studies List */}
          <div className="space-y-8 sm:space-y-12">
            {REAL_CASE_STUDIES.map((cs, idx) => {
              const chartData = getCaseStudyChartData(cs);
              return (
                <motion.article
                  key={cs.slug}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.2) }}
                  className="p-5 sm:p-8 md:p-10 rounded-2xl border border-[rgba(148,163,184,0.16)] bg-[#080F1C]/90 backdrop-blur-xl relative overflow-hidden hover:border-[#0066FF]/50 transition-all space-y-6 sm:space-y-8"
                >
                  {/* Top Header */}
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-[rgba(148,163,184,0.12)]">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="text-xs font-mono text-[#53A8FF] uppercase tracking-wider font-semibold">
                          Case Study #{cs.number}
                        </span>
                        <span className="text-[#69788E]">·</span>
                        <span className="text-xs font-mono text-[#BFC9D8] inline-flex items-center gap-1.5">
                          <Clock size={12} className="text-[#53A8FF]" />
                          Campaign Duration: {cs.duration}
                        </span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-display font-semibold text-[#F5F7FA]">
                        {cs.clientType}
                      </h2>
                    </div>

                    <span className="font-display text-xl sm:text-2xl font-semibold text-[#53A8FF] shrink-0 tabular-nums">
                      {cs.revenueOutcome}
                    </span>
                  </div>

                  {/* Visual Funnel Graph + Metric Strip */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    <div className="lg:col-span-5 rounded-xl border border-[rgba(148,163,184,0.12)] bg-[#050912] p-4 space-y-2">
                      <div className="flex justify-between font-mono text-[10px]">
                        <span className="text-[#53A8FF]">VERIFIED CONVERSION FUNNEL</span>
                        <span className="text-[#69788E] tabular-nums">{cs.prospects} prospects</span>
                      </div>
                      <div className="w-full h-[140px]">
                        <ResponsiveContainer width="100%" height={140}>
                          <BarChart data={chartData} margin={{ top: 4, right: 6, left: -22, bottom: 0 }}>
                            <XAxis
                              dataKey="stage"
                              tick={{ fill: "#9CA9BC", fontSize: 10, fontFamily: "Geist Mono" }}
                              axisLine={false}
                              tickLine={false}
                            />
                            <YAxis
                              tick={{ fill: "#69788E", fontSize: 10, fontFamily: "Geist Mono" }}
                              axisLine={false}
                              tickLine={false}
                            />
                            <Tooltip
                              allowEscapeViewBox={{ x: false, y: false }}
                              wrapperStyle={{ zIndex: 20 }}
                              contentStyle={{
                                backgroundColor: "#080F1C",
                                border: "1px solid rgba(83,168,255,0.35)",
                                borderRadius: "8px",
                                fontSize: "11px",
                                color: "#F5F7FA",
                              }}
                            />
                            <Bar dataKey="count" name="Verified Count" fill="#0066FF" radius={[4, 4, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {cs.funnelSteps.map((step, sIdx) => {
                        const isLast = sIdx === cs.funnelSteps.length - 1;
                        return (
                          <div
                            key={step.label}
                            className={`p-3 rounded-xl border ${
                              isLast
                                ? "border-[#0066FF]/50 bg-[#0066FF]/10"
                                : "border-[rgba(148,163,184,0.12)] bg-[#050912]"
                            }`}
                          >
                            <div className="text-[10px] font-mono text-[#69788E] uppercase truncate">
                              {step.label}
                            </div>
                            <div
                              className={`text-sm sm:text-base font-display font-semibold mt-0.5 tabular-nums ${
                                isLast ? "text-[#53A8FF]" : "text-[#F5F7FA]"
                              }`}
                            >
                              {step.value}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Campaign Timeline & Milestone Progression */}
                  <div className="space-y-4">
                    <h3 className="text-xs font-mono uppercase tracking-wider text-[#53A8FF] flex items-center gap-2">
                      <Calendar size={14} className="text-[#53A8FF]" />
                      <span>Campaign Timeline &amp; Milestone Progression</span>
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {cs.timeline.map((phase) => (
                        <div
                          key={phase.dayRange}
                          className="p-4 rounded-xl bg-[#050912] border border-[rgba(148,163,184,0.12)] space-y-1.5"
                        >
                          <div className="text-xs font-mono text-[#53A8FF] font-semibold">
                            {phase.dayRange}
                          </div>
                          <div className="text-sm font-display text-[#F5F7FA] font-semibold">
                            {phase.title}
                          </div>
                          <p className="text-xs text-[#9CA9BC] font-sans leading-relaxed">
                            {phase.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Footer Link */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[rgba(148,163,184,0.1)]">
                    <span className="text-xs font-mono text-[#69788E]">
                      {cs.clientType} Client Result
                    </span>
                    <Link
                      to={`/case-studies/${cs.slug}`}
                      className="min-h-[44px] py-2 text-xs font-mono text-[#53A8FF] hover:text-[#F5F7FA] font-semibold inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>Read Full Case Study &amp; Conversion Breakdown</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Bottom Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-14 sm:mt-20 p-6 sm:p-10 md:p-14 rounded-2xl border border-[rgba(148,163,184,0.16)] bg-gradient-to-b from-[#0D1523] to-[#050912] text-center space-y-6"
          >
            <h2 className="text-2xl sm:text-4xl font-display font-semibold text-[#F5F7FA]">
              Ready to Turn Cold LinkedIn Prospects Into Paying Retainers?
            </h2>
            <p className="text-[#9CA9BC] text-[15px] sm:text-base max-w-xl mx-auto leading-relaxed font-sans">
              Book a free strategy session with our founders, Vedansh and Abhay, and get a free pipeline audit tailored to your offer and ICP.
            </p>
            <div className="pt-2 sm:pt-4">
              <LuxuryButton
                variant="primary"
                size="lg"
                onClick={() => setIsAuditModalOpen(true)}
                className="w-full sm:w-auto min-h-[48px]"
              >
                <span>Book a Free Strategy Session &amp; Pipeline Audit</span>
                <ArrowRight size={18} />
              </LuxuryButton>
            </div>
          </motion.div>
        </div>
      </div>

      <AuditModal
        isOpen={isAuditModalOpen}
        onClose={() => setIsAuditModalOpen(false)}
      />
    </PageLayout>
  );
}

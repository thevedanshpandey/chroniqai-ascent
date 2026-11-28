import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  HelpCircle,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { SEOHead } from "@/components/seo/SEOHead";
import {
  ArticleSchema,
  BreadcrumbSchema,
  FAQPageSchema,
} from "@/components/seo/StructuredData";
import { LuxuryButton } from "@/components/ui/luxury-button";
import { AuditModal } from "@/components/modals/AuditModal";
import {
  getCaseStudyBySlug,
  REAL_CASE_STUDIES,
} from "@/data/caseStudies";

export default function CaseStudyDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [isAuditModalOpen, setIsAuditModalOpen] = useState(false);

  const study = getCaseStudyBySlug(slug);

  if (!study) {
    return <Navigate to="/case-studies" replace />;
  }

  const currentIndex = REAL_CASE_STUDIES.findIndex((c) => c.slug === study.slug);
  const relatedStudies = [
    REAL_CASE_STUDIES[(currentIndex + 1) % REAL_CASE_STUDIES.length],
    REAL_CASE_STUDIES[(currentIndex + 2) % REAL_CASE_STUDIES.length],
  ];

  const pageUrl = `https://chroniqai.com/case-studies/${study.slug}`;

  return (
    <PageLayout>
      <SEOHead
        title={study.seoTitle}
        description={study.seoDescription}
        canonical={pageUrl}
        ogType="article"
        keywords={study.keywords}
      />
      <ArticleSchema
        title={study.headline}
        description={study.seoDescription}
        url={pageUrl}
        datePublished={study.publishDate}
        authorName="Vedansh Pandey & Abhay Rawat — ChroniqAI"
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://chroniqai.com" },
          { name: "Case Studies", url: "https://chroniqai.com/case-studies" },
          {
            name: `Case Study #${study.number}: ${study.clientType}`,
            url: pageUrl,
          },
        ]}
      />
      <FAQPageSchema faqs={study.faqs} />

      <article className="relative pt-24 pb-16 sm:pt-32 sm:pb-24 text-left">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl space-y-10 sm:space-y-12">
          {/* Breadcrumbs & Back Link */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/case-studies"
              className="inline-flex items-center gap-2 min-h-[44px] py-2 text-xs font-mono text-platinum hover:text-white transition-colors"
            >
              <ArrowLeft size={14} />
              <span>Back to All Case Studies</span>
            </Link>

            <nav
              aria-label="Breadcrumb"
              className="text-xs font-mono text-muted-foreground flex items-center gap-2"
            >
              <Link to="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link
                to="/case-studies"
                className="hover:text-white transition-colors"
              >
                Case Studies
              </Link>
              <span>/</span>
              <span className="text-platinum">#{study.number}</span>
            </nav>
          </div>

          {/* Header */}
          <header className="space-y-5">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
              <span className="text-[#53A8FF] font-semibold">
                Case Study #{study.number}
              </span>
              <span aria-hidden="true" className="text-[#69788E]">·</span>
              <span className="text-[#F5F7FA] font-semibold">
                {study.clientType}
              </span>
              <span aria-hidden="true" className="text-[#69788E]">·</span>
              <span className="inline-flex items-center gap-1.5 text-[#9CA9BC]">
                <Clock size={12} />
                Campaign Duration: {study.duration}
              </span>
            </div>

            <h1 className="text-[clamp(1.85rem,4.5vw,3rem)] font-display font-semibold text-[#F5F7FA] tracking-tight leading-[1.12]">
              {study.headline}
            </h1>

            <p className="text-[15px] sm:text-lg text-[#9CA9BC] font-sans leading-relaxed">
              {study.executiveSummary}
            </p>
          </header>

          {/* Direct Answer / GEO Summary Box */}
          <aside
            aria-label="Verified Campaign Summary"
            className="p-6 md:p-7 rounded-2xl border border-platinum/30 bg-card/85 backdrop-blur-xl space-y-2.5"
          >
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-platinum">
              <Sparkles size={14} className="text-platinum-glow" />
              <span>Verified Campaign Outcome (Key Facts)</span>
            </div>
            <p className="text-sm sm:text-base text-slate-200 font-modern leading-relaxed">
              {study.directAnswer}
            </p>
          </aside>

          {/* Full Conversion Funnel Grid */}
          <section aria-labelledby="conversion-funnel-heading" className="space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-xs font-mono text-platinum uppercase tracking-wider block">
                  End-to-End Pipeline Attribution
                </span>
                <h2
                  id="conversion-funnel-heading"
                  className="text-2xl sm:text-3xl font-luxury text-white mt-1"
                >
                  From Cold Prospects to Paying Clients
                </h2>
              </div>
              <div className="text-xl sm:text-2xl font-display text-[#53A8FF] font-semibold tabular-nums">
                {study.revenueOutcome}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {study.funnelSteps.map((step, idx) => {
                const isLast = idx === study.funnelSteps.length - 1;
                return (
                  <div
                    key={step.label}
                    className={`p-4 rounded-xl border ${
                      isLast
                        ? "border-[#0066FF]/50 bg-[#0066FF]/10"
                        : "border-[rgba(148,163,184,0.14)] bg-[#080F1C]"
                    } space-y-1`}
                  >
                    <div className="text-[11px] font-mono text-[#69788E] uppercase tracking-wide">
                      {idx + 1}. {step.label}
                    </div>
                    <div
                      className={`text-xl sm:text-2xl font-display font-semibold tabular-nums ${
                        isLast ? "text-[#53A8FF]" : "text-[#F5F7FA]"
                      }`}
                    >
                      {step.value}
                    </div>
                    {step.note && (
                      <div className="text-[11px] font-mono text-[#9CA9BC]">
                        {step.note}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Campaign Timeline & Milestone Progression */}
          <section aria-labelledby="timeline-heading" className="space-y-6">
            <div>
              <span className="text-xs font-mono text-platinum uppercase tracking-wider block">
                Execution Roadmap
              </span>
              <h2
                id="timeline-heading"
                className="text-2xl sm:text-3xl font-luxury text-white mt-1"
              >
                Campaign Timeline &amp; Milestone Progression
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {study.timeline.map((phase, idx) => (
                <div
                  key={phase.dayRange}
                  className="p-6 rounded-2xl border border-glass-border bg-card/75 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 font-semibold">
                      <Calendar size={13} />
                      <span>{phase.dayRange}</span>
                    </span>
                    <span className="text-[11px] font-mono text-muted-foreground">
                      Phase 0{idx + 1}
                    </span>
                  </div>
                  <h3 className="text-lg font-luxury text-white">
                    {phase.title}
                  </h3>
                  <p className="text-sm text-slate-300 font-modern leading-relaxed">
                    {phase.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Challenge & System Architecture */}
          <section className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-5 p-6 rounded-2xl border border-border/60 bg-secondary/35 space-y-3">
              <h2 className="text-xl font-luxury text-white">
                The Acquisition Bottleneck
              </h2>
              <p className="text-sm text-slate-300 font-modern leading-relaxed">
                {study.challenge}
              </p>
            </div>

            <div className="md:col-span-7 p-6 rounded-2xl border border-glass-border bg-card/75 space-y-4">
              <h2 className="text-xl font-luxury text-white">
                Gravity Architecture Deployed
              </h2>
              <ul className="space-y-3">
                {study.architectureBuilt.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-slate-200 font-modern leading-relaxed"
                  >
                    <CheckCircle2
                      size={16}
                      className="text-emerald-400 shrink-0 mt-0.5"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Conversion Efficiency Benchmarks Table (SEO / GEO Structured Data) */}
          <section aria-labelledby="benchmarks-heading" className="space-y-5">
            <div>
              <span className="text-xs font-mono text-platinum uppercase tracking-wider block">
                Quantitative Telemetry
              </span>
              <h2
                id="benchmarks-heading"
                className="text-2xl sm:text-3xl font-luxury text-white mt-1"
              >
                Campaign Efficiency Benchmarks
              </h2>
            </div>

            {/* Mobile Stacked Cards */}
            <div className="md:hidden space-y-3">
              {study.benchmarks.map((row) => (
                <div
                  key={row.metric}
                  className="p-4 rounded-xl border border-glass-border bg-card/75 space-y-1.5"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-xs font-mono uppercase tracking-wider text-platinum">
                      {row.metric}
                    </span>
                    <span className="text-base font-mono font-semibold text-emerald-400 tabular-nums shrink-0">
                      {row.value}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 font-modern leading-relaxed">
                    {row.context}
                  </p>
                </div>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto rounded-2xl border border-glass-border bg-card/75">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border/60 bg-secondary/60 text-xs font-mono uppercase text-platinum">
                    <th className="py-3.5 px-5">Performance Metric</th>
                    <th className="py-3.5 px-5">Verified Result</th>
                    <th className="py-3.5 px-5">Pipeline Context</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40 text-sm font-modern">
                  {study.benchmarks.map((row) => (
                    <tr key={row.metric} className="hover:bg-secondary/25">
                      <td className="py-3.5 px-5 font-medium text-white">
                        {row.metric}
                      </td>
                      <td className="py-3.5 px-5 font-mono font-semibold text-emerald-400">
                        {row.value}
                      </td>
                      <td className="py-3.5 px-5 text-slate-300">
                        {row.context}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Strategic Takeaways */}
          <section className="p-6 md:p-8 rounded-2xl border border-glass-border bg-secondary/30 space-y-4">
            <h2 className="text-xl font-luxury text-white flex items-center gap-2">
              <TrendingUp size={18} className="text-emerald-400" />
              <span>Key Takeaways for B2B Founders</span>
            </h2>
            <ul className="space-y-2.5">
              {study.strategicTakeaways.map((takeaway) => (
                <li
                  key={takeaway}
                  className="flex items-start gap-2.5 text-sm text-slate-200 font-modern leading-relaxed"
                >
                  <span className="text-platinum font-mono mt-0.5">→</span>
                  <span>{takeaway}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* FAQs */}
          <section aria-labelledby="faq-heading" className="space-y-5">
            <h2 id="faq-heading" className="text-2xl sm:text-3xl font-luxury text-white">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {study.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="p-6 rounded-2xl bg-card/75 border border-glass-border space-y-2"
                >
                  <h3 className="text-base font-semibold text-white flex items-start gap-2.5">
                    <HelpCircle
                      size={18}
                      className="text-platinum shrink-0 mt-0.5"
                    />
                    <span>{faq.question}</span>
                  </h3>
                  <p className="text-sm text-slate-300 font-modern leading-relaxed pl-7">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Related Case Studies */}
          <section className="space-y-4 pt-4 border-t border-border/50">
            <h2 className="text-lg font-luxury text-white">
              Explore More Verified Client Campaigns
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedStudies.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/case-studies/${rel.slug}`}
                  className="p-5 rounded-xl border border-glass-border bg-card/65 hover:border-primary/50 transition-colors flex flex-col justify-between gap-3 group"
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-platinum">Case Study #{rel.number}</span>
                    <span className="text-emerald-400 font-semibold">
                      {rel.revenueOutcome}
                    </span>
                  </div>
                  <div className="text-base font-luxury text-white group-hover:text-platinum transition-colors">
                    {rel.clientType} ({rel.duration})
                  </div>
                  <div className="text-xs font-mono text-muted-foreground group-hover:text-white flex items-center gap-1">
                    <span>Read campaign breakdown</span>
                    <ArrowRight size={12} />
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Bottom CTA */}
          <section className="p-6 sm:p-8 md:p-12 rounded-2xl border border-[#0066FF]/40 bg-gradient-to-b from-[#0D1523] to-[#050912] text-center space-y-5">
            <h2 className="text-2xl sm:text-4xl font-display font-semibold text-[#F5F7FA]">
              Want Similar Pipeline Results For Your Agency or B2B Offer?
            </h2>
            <p className="text-[15px] sm:text-base text-[#9CA9BC] max-w-xl mx-auto font-sans leading-relaxed">
              Book a free strategy session with our founders, Vedansh and Abhay, and get a free pipeline audit tailored to your target ICP.
            </p>
            <div className="pt-2">
              <LuxuryButton
                variant="primary"
                size="lg"
                onClick={() => setIsAuditModalOpen(true)}
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2"
              >
                <span>Book a Free Strategy Session &amp; Pipeline Audit</span>
                <ArrowRight size={18} />
              </LuxuryButton>
            </div>
          </section>
        </div>
      </article>

      <AuditModal
        isOpen={isAuditModalOpen}
        onClose={() => setIsAuditModalOpen(false)}
      />
    </PageLayout>
  );
}

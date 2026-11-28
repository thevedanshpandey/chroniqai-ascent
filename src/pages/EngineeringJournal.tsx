import { useState } from "react";
import { motion } from "framer-motion";
import { PageLayout } from "@/components/layout/PageLayout";
import { SEOHead } from "@/components/seo/SEOHead";
import { BreadcrumbSchema } from "@/components/seo/StructuredData";
import { LuxuryButton } from "@/components/ui/luxury-button";
import { AuditModal } from "@/components/modals/AuditModal";
import { ArrowRight, Zap, CheckCircle2, GitCommit } from "lucide-react";

const journalEntries = [
  {
    week: "Week 18",
    date: "July 2026",
    title: "Gravity Outbound: Real-Time Executive Hiring & Growth Signal Pipeline",
    summary: "Integrated real-time feeds for executive hiring appointments and company expansion milestones.",
    changes: [
      "Real-time processing from executive hiring announcements to prioritized lead queues",
      "Automated extraction of strategic company initiatives from recent public updates",
      "Direct CRM synchronization with instant meeting attribution",
    ],
    impact: "Meeting booking velocity increased by 22% across active B2B clients.",
  },
  {
    week: "Week 16",
    date: "June 2026",
    title: "Buyer Intent Detection & Company Trigger Upgrades",
    summary: "Expanded company trigger data to identify high-intent buyer accounts earlier in their buying cycle.",
    changes: [
      "Added technology stack upgrade signals across 40+ software categories",
      "Refined filtering to eliminate dormant accounts before outreach is drafted",
      "Introduced automated company size and role verification",
    ],
    impact: "Response rates improved by 28% across all new outbound sequences.",
  },
  {
    week: "Week 14",
    date: "May 2026",
    title: "Executive Voice Personalization & Tone Calibration",
    summary: "Upgraded message generation to craft natural 1-to-1 conversations matching the founder's authentic tone.",
    changes: [
      "Voice calibration based on founder writing samples and interview transcripts",
      "Contextual follow-up sequences that answer common prospect questions naturally",
      "LinkedIn account warming and daily safety limits verification",
    ],
    impact: "Average outbound reply rate jumped from 11.2% to 18.4%.",
  },
  {
    week: "Week 12",
    date: "April 2026",
    title: "Automated Calendar Scheduling & Meeting Briefs",
    summary: "Eliminated scheduling delays by placing confirmed sales calls directly on rep calendars.",
    changes: [
      "Automated time zone and sales rep availability coordination",
      "Pre-meeting research briefs automatically attached to Google Calendar invites",
      "CRM stage progression automatically updated upon positive response",
    ],
    impact: "Saved sales reps over 20 hours per week on manual research and scheduling.",
  },
];

export default function EngineeringJournal() {
  const [isAuditModalOpen, setIsAuditModalOpen] = useState(false);

  return (
    <PageLayout>
      <SEOHead
        title="Engineering Journal — ChroniqAI Gravity Development Log"
        description="Weekly updates, architecture improvements, and performance benchmarks from the ChroniqAI Gravity engineering team."
        canonical="https://chroniqai.com/journal"
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://chroniqai.com" },
          { name: "Engineering Journal", url: "https://chroniqai.com/journal" },
        ]}
      />

      <div className="pt-24 pb-16 sm:pt-32 sm:pb-24 relative overflow-hidden text-left">
        {/* Glow backdrop */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] hero-gradient pointer-events-none -z-10" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-5 mb-12 sm:mb-20"
          >
            <div className="font-mono text-xs tracking-[0.16em] uppercase text-[#53A8FF]">
              Documenting the Platform Engine
            </div>

            <h1 className="text-[clamp(2rem,5vw,4.25rem)] font-display font-semibold text-[#F5F7FA] tracking-tight leading-[1.08]">
              Engineering Journal
            </h1>

            <p className="text-[15px] sm:text-xl text-[#9CA9BC] font-sans max-w-2xl mx-auto leading-relaxed">
              We build client acquisition infrastructure like software. Here is what we changed, optimized, and deployed inside ChroniqAI Gravity.
            </p>
          </motion.div>

          {/* Journal Entries List */}
          <div className="space-y-8 sm:space-y-12">
            {journalEntries.map((entry, idx) => (
              <motion.div
                key={entry.week}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="p-5 sm:p-8 md:p-10 rounded-2xl border border-glass-border bg-card/70 backdrop-blur-xl relative overflow-hidden group hover:border-primary/50 transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-border/60">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-semibold text-[#53A8FF]">
                      {entry.week}
                    </span>
                    <span className="text-xs font-mono text-[#69788E]">· {entry.date}</span>
                  </div>

                  <div className="text-xs font-mono text-[#53A8FF] flex items-center gap-1.5">
                    <GitCommit size={14} /> Platform Update
                  </div>
                </div>

                <h2 className="text-2xl sm:text-3xl font-display font-semibold text-[#F5F7FA] mb-3">
                  {entry.title}
                </h2>

                <p className="text-[#9CA9BC] text-sm sm:text-base leading-relaxed mb-6 font-sans">
                  {entry.summary}
                </p>

                <div className="p-4 rounded-xl bg-[#050912] border border-[rgba(148,163,184,0.12)] mb-6 space-y-2">
                  <div className="text-xs font-mono text-[#53A8FF] uppercase tracking-wider mb-2">
                    Key Technical Improvements:
                  </div>
                  {entry.changes.map((change, cIdx) => (
                    <div key={cIdx} className="text-xs sm:text-sm text-[#BFC9D8] flex items-start gap-2">
                      <CheckCircle2 size={15} className="text-emerald-400 shrink-0 mt-0.5" />
                      <span>{change}</span>
                    </div>
                  ))}
                </div>

                <div className="p-3.5 rounded-lg bg-[#0066FF]/10 border border-[#53A8FF]/30 text-[#53A8FF] text-xs font-mono font-semibold flex items-center gap-2">
                  <Zap size={15} className="shrink-0" />
                  <span>Verified Outcome: {entry.impact}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-14 sm:mt-20 p-6 sm:p-10 md:p-14 rounded-2xl border border-glass-border bg-gradient-card text-center space-y-6"
          >
            <h2 className="text-2xl sm:text-4xl font-luxury text-white">
              Want This Acquisition System Inside Your Company?
            </h2>
            <p className="text-muted-foreground text-[15px] sm:text-base max-w-xl mx-auto leading-relaxed">
              Book a free strategy session with our founders to get a free pipeline audit and see how ChroniqAI Gravity books qualified meetings on your calendar.
            </p>
            <div className="pt-2 sm:pt-4">
              <LuxuryButton
                variant="platinum"
                size="lg"
                onClick={() => setIsAuditModalOpen(true)}
                className="w-full sm:w-auto min-h-[48px]"
              >
                Book a Free Strategy Session & Pipeline Audit
                <ArrowRight size={18} className="ml-2" />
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

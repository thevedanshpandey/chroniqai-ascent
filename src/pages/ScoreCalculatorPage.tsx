import { useState } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { SEOHead } from "@/components/seo/SEOHead";
import { BreadcrumbSchema } from "@/components/seo/StructuredData";
import { RevenueScoreCalculator } from "@/components/revenue/RevenueScoreCalculator";
import { AuditModal } from "@/components/modals/AuditModal";

export default function ScoreCalculatorPage() {
  const [isAuditModalOpen, setIsAuditModalOpen] = useState(false);
  const [auditScore, setAuditScore] = useState<number | undefined>(undefined);

  const handleOpenAudit = (score?: number) => {
    setAuditScore(score);
    setIsAuditModalOpen(true);
  };

  return (
    <PageLayout>
      <SEOHead
        title="B2B Acquisition Score Calculator — ChroniqAI Gravity"
        description="Calculate your B2B LinkedIn client acquisition score out of 100 and identify hidden pipeline bottlenecks."
        canonical="https://chroniqai.com/score-calculator"
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://chroniqai.com" },
          { name: "Score Calculator", url: "https://chroniqai.com/score-calculator" },
        ]}
      />

      <div className="pt-24 pb-16 sm:pt-32 sm:pb-24 relative overflow-hidden">
        {/* Glow backdrop */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] hero-gradient pointer-events-none -z-10" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <RevenueScoreCalculator onOpenAudit={handleOpenAudit} />
        </div>
      </div>

      <AuditModal
        isOpen={isAuditModalOpen}
        onClose={() => setIsAuditModalOpen(false)}
        initialScore={auditScore}
      />
    </PageLayout>
  );
}

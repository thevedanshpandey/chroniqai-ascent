import { useState } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { SEOHead } from "@/components/seo/SEOHead";
import {
  SoftwareApplicationSchema,
  FAQPageSchema,
  ServiceSchema,
  BreadcrumbSchema,
} from "@/components/seo/StructuredData";
import { AuditModal } from "@/components/modals/AuditModal";
import { GravityHeroAndPhilosophy } from "@/components/gravity/GravityHeroAndPhilosophy";
import { GravityDeliverablesSection } from "@/components/gravity/GravityDeliverablesSection";
import { GravityConversationJourneySection } from "@/components/gravity/GravityConversationJourneySection";
import { GravityTimelineSection } from "@/components/gravity/GravityTimelineSection";
import { GravityResultsSection } from "@/components/gravity/GravityResultsSection";
import { GravityCommitmentSection } from "@/components/gravity/GravityCommitmentSection";
import { GravityFoundersSection } from "@/components/gravity/GravityFoundersSection";
import { GravityFAQSection } from "@/components/gravity/GravityFAQSection";
import { GravityFinalCTASection } from "@/components/gravity/GravityFinalCTASection";
import { GRAVITY_FAQS } from "@/data/gravityFaqs";

export default function GravityPlatform() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);

  const openStrategyCall = () => setIsApplyModalOpen(true);

  return (
    <PageLayout>
      <SEOHead
        title="ChroniqAI Gravity | Done-For-You B2B Client Acquisition"
        description="Stop chasing clients. Let them fall into your calendar. We find your ideal clients, start conversations on your behalf and book qualified sales calls directly on your calendar."
        canonical="https://chroniqai.com/gravity"
        keywords="ChroniqAI Gravity, LinkedIn client acquisition, B2B sales meetings, done-for-you outbound, book a free strategy call"
      />
      <SoftwareApplicationSchema />
      <ServiceSchema
        name="ChroniqAI Gravity — Done-For-You B2B Client Acquisition"
        description="Managed B2B LinkedIn client acquisition system that identifies right-fit decision-makers, runs founder-voice conversations, qualifies buyers, and books sales calls directly onto your calendar."
        url="https://chroniqai.com/gravity"
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://chroniqai.com/" },
          { name: "Gravity", url: "https://chroniqai.com/gravity" },
        ]}
      />
      <FAQPageSchema faqs={GRAVITY_FAQS} />

      {/* 1 & 2. Hero + Gravity Philosophy with single persistent Scenes3D WebGL Black Hole */}
      <GravityHeroAndPhilosophy onBookStrategyCall={openStrategyCall} />

      {/* 3. What we handle for you (7 deliverables) */}
      <GravityDeliverablesSection />

      {/* 4. From a stranger to your next sales call (5-stage interactive conversation flow) */}
      <GravityConversationJourneySection />

      {/* 5. Here's what happens after you start (4-phase connected timeline) */}
      <GravityTimelineSection />

      {/* 6. Real clients. Real results. (Featured #05 + compact right-to-left marquee) */}
      <GravityResultsSection />

      {/* 7. We stay accountable to your results */}
      <GravityCommitmentSection />

      {/* 8. Meet the founders */}
      <GravityFoundersSection />

      {/* 9. Frequently asked questions */}
      <GravityFAQSection onBookStrategyCall={openStrategyCall} />

      {/* 10. Ready to stop chasing clients? */}
      <GravityFinalCTASection onBookStrategyCall={openStrategyCall} />

      {/* Footer is rendered by PageLayout */}
      <AuditModal
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
      />
    </PageLayout>
  );
}

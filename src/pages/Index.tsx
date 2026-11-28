import { PageLayout, useGlobalAuditModal } from "@/components/layout/PageLayout";
import { SEOHead } from "@/components/seo/SEOHead";
import {
  FAQPageSchema,
  OrganizationSchema,
  ServiceSchema,
  WebsiteSchema,
} from "@/components/seo/StructuredData";
import { CinematicHero } from "@/components/chroniq/CinematicHero";
import { GlobalCredibilitySection } from "@/components/chroniq/GlobalCredibilitySection";
import { AcquisitionComparisonSection } from "@/components/chroniq/AcquisitionComparisonSection";
import { ScrollDrivenGravityProcess } from "@/components/chroniq/ScrollDrivenGravityProcess";
import { CaseStudyShowcaseSection } from "@/components/chroniq/CaseStudyShowcaseSection";
import { FourPillarsBento } from "@/components/chroniq/FourPillarsBento";
import { RevenueFunnelSection } from "@/components/chroniq/RevenueFunnelSection";
import { WhyGravityDifferentSection } from "@/components/chroniq/WhyGravityDifferentSection";
import { FounderEditorialSection } from "@/components/chroniq/FounderEditorialSection";
import { FAQSection } from "@/components/chroniq/FAQSection";
import { HOMEPAGE_FAQS } from "@/data/homepageFaqs";
import { CinematicEarthCTA } from "@/components/chroniq/CinematicEarthCTA";

function HomeContent() {
  const { openAuditModal } = useGlobalAuditModal();

  return (
    <>
      <SEOHead
        title="ChroniqAI | AI Revenue Infrastructure & Client Acquisition"
        description="ChroniqAI builds and runs done-for-you B2B client acquisition systems powered by the Gravity engine—finding ready buyers, writing thoughtful outreach, and booking qualified sales calls onto your calendar."
        canonical="https://chroniqai.com/"
        keywords="ChroniqAI, ChroniqAI Gravity, B2B client acquisition, done-for-you outbound system, buyer intent signals, B2B appointment setting, qualified sales meetings, predictable B2B pipeline"
      />
      <OrganizationSchema />
      <WebsiteSchema />
      <ServiceSchema
        name="ChroniqAI Gravity Client Acquisition Infrastructure"
        description="Done-for-you B2B client acquisition systems powered by the Gravity engine—identifying buyer intent, managing authentic outreach, and booking qualified sales meetings."
        url="https://chroniqai.com/"
        features={[
          "Buyer Intent Signal Identification",
          "Account Context & ICP Research",
          "1-to-1 Founder Voice Outreach",
          "Qualified Sales-Ready Calendar Booking",
          "Monthly Qualified Meeting Guarantee",
        ]}
      />
      <FAQPageSchema
        faqs={HOMEPAGE_FAQS.map((item) => ({
          question: item.q,
          answer: item.a,
        }))}
      />

      <CinematicHero onBookStrategyCall={() => openAuditModal()} />
      <GlobalCredibilitySection />
      <AcquisitionComparisonSection />
      <ScrollDrivenGravityProcess onOpenAudit={() => openAuditModal()} />
      <CaseStudyShowcaseSection onOpenAudit={() => openAuditModal()} />
      <FourPillarsBento />
      <RevenueFunnelSection onOpenAudit={() => openAuditModal()} />
      <WhyGravityDifferentSection />
      <FounderEditorialSection />
      <FAQSection />
      <CinematicEarthCTA onOpenAudit={() => openAuditModal()} />
    </>
  );
}

export default function Index() {
  return (
    <PageLayout>
      <HomeContent />
    </PageLayout>
  );
}

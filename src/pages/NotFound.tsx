import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { SEOHead } from "@/components/seo/SEOHead";
import { LuxuryButton } from "@/components/ui/luxury-button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <PageLayout>
      <SEOHead
        title="Page Not Found | ChroniqAI"
        description="The requested route could not be found on ChroniqAI."
        noindex
      />
      <div className="flex min-h-[75vh] items-center justify-center px-4 sm:px-6 py-24 sm:py-32 text-center bg-[#03060D]">
        <div className="max-w-md space-y-5">
          <div className="font-mono text-xs tracking-[0.16em] uppercase text-[#53A8FF]">
            Error 404
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#F5F7FA]">
            Page not found
          </h1>
          <p className="font-sans text-[15px] sm:text-sm text-[#9CA9BC]">
            The route you requested could not be located on ChroniqAI.
          </p>
          <div className="pt-2">
            <Link to="/" className="inline-block">
              <LuxuryButton variant="primary" size="default" className="min-h-[44px]">
                <ArrowLeft size={15} />
                <span>Return to ChroniqAI</span>
              </LuxuryButton>
            </Link>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default NotFound;

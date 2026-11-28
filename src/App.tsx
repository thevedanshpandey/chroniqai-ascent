import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ScrollToTop } from "@/components/ScrollToTop";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import Index from "./pages/Index";
import GravityPlatform from "./pages/GravityPlatform";

const CaseStudies = lazy(() => import("./pages/CaseStudies"));
const HowWeThink = lazy(() => import("./pages/HowWeThink"));
const ScoreCalculatorPage = lazy(() => import("./pages/ScoreCalculatorPage"));
const Resources = lazy(() => import("./pages/Resources"));
const ResourcePost = lazy(() => import("./pages/ResourcePost"));
const EngineeringJournal = lazy(() => import("./pages/EngineeringJournal"));
const CaseStudyDetail = lazy(() => import("./pages/case-studies/CaseStudyDetail"));
const Terms = lazy(() => import("./pages/Terms"));
const Privacy = lazy(() => import("./pages/Privacy"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

function RouteFallback() {
  return (
    <div
      className="min-h-screen bg-[#05080F] flex items-center justify-center"
      aria-label="Loading page"
    >
      <div className="w-7 h-7 rounded-full border-2 border-[#1B2738] border-t-[#4295FF] animate-spin" />
    </div>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <SmoothScrollProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/gravity" element={<GravityPlatform />} />
              <Route path="/ironman" element={<Navigate to="/gravity" replace />} />
              <Route path="/platform" element={<Navigate to="/gravity" replace />} />
              <Route path="/solutions" element={<Navigate to="/gravity" replace />} />
              <Route path="/modules" element={<Navigate to="/gravity" replace />} />
              <Route path="/case-studies" element={<CaseStudies />} />
              <Route path="/case-studies/scalemetrics-devops" element={<Navigate to="/case-studies" replace />} />
              <Route path="/case-studies/cybersecurity-enterprise" element={<Navigate to="/case-studies" replace />} />
              <Route path="/case-studies/ai-saas-platform" element={<Navigate to="/case-studies" replace />} />
              <Route path="/case-studies/:slug" element={<CaseStudyDetail />} />
              <Route path="/how-we-think" element={<HowWeThink />} />
              <Route path="/score-calculator" element={<ScoreCalculatorPage />} />
              <Route path="/resources" element={<Resources />} />
              <Route path="/resources/:slug" element={<ResourcePost />} />
              <Route path="/journal" element={<EngineeringJournal />} />
              <Route path="/engineering-journal" element={<EngineeringJournal />} />

              {/* Removed guides and changelog routes redirected cleanly */}
              <Route path="/guides" element={<Navigate to="/" replace />} />
              <Route path="/guides/*" element={<Navigate to="/" replace />} />
              <Route path="/changelog" element={<Navigate to="/" replace />} />

              {/* Compatibility and redirect routes */}
              <Route path="/automation" element={<Navigate to="/gravity" replace />} />
              <Route path="/branding" element={<Navigate to="/gravity" replace />} />
              <Route path="/seo" element={<Navigate to="/gravity" replace />} />
              <Route path="/philosophy" element={<Navigate to="/how-we-think" replace />} />
              <Route path="/about" element={<Navigate to="/how-we-think" replace />} />
              <Route path="/contact" element={<Navigate to="/score-calculator" replace />} />

              <Route path="/terms" element={<Terms />} />
              <Route path="/privacy" element={<Privacy />} />
              {/* CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </SmoothScrollProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

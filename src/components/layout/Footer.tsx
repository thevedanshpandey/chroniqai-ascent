import { Link } from "react-router-dom";
import { ArrowUpRight, Linkedin } from "lucide-react";
import { ChroniqBrandLogo } from "@/components/chroniq/ChroniqBrandLogo";

const footerLinks = {
  platform: [
    { name: "Gravity Overview", href: "/gravity", isInternal: true },
    { name: "How Gravity Works", href: "/#process", isInternal: false },
    { name: "Core Pillars", href: "/#pillars", isInternal: false },
    { name: "Meeting Calculator", href: "/#calculator", isInternal: false },
    { name: "Pipeline Readiness Score", href: "/score-calculator", isInternal: true },
  ],
  evidence: [
    { name: "Client Results", href: "/case-studies", isInternal: true },
    { name: "How We Think", href: "/how-we-think", isInternal: true },
    { name: "Resources & Guides", href: "/resources", isInternal: true },
    { name: "Engineering Journal", href: "/journal", isInternal: true },
  ],
};

export function Footer() {
  return (
    <footer className="relative border-t border-[#1B2738] bg-[#05080F] text-left overflow-hidden">
      {/* Subtle Top Rim Horizon Light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[min(920px,95%)] h-px bg-gradient-to-r from-transparent via-[#0066FF]/55 to-transparent"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-6 sm:pt-16 sm:pb-8 relative z-10 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-12">
          {/* Column 1: Brand Positioning */}
          <div className="md:col-span-5 space-y-4 sm:space-y-5">
            <Link
              to="/"
              className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4295FF] rounded-lg"
              aria-label="ChroniqAI Home"
            >
              <ChroniqBrandLogo variant="footer" alt="ChroniqAI" />
            </Link>

            <p className="font-sans text-sm text-[#A0AEC0] leading-relaxed max-w-sm">
              Done-for-you B2B client acquisition built and managed for founders and leadership teams. You focus on closing. We handle everything before the call.
            </p>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1">
              <a
                href="https://www.linkedin.com/company/chroniqai"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] md:min-h-0 text-xs font-medium text-[#A0AEC0] hover:text-[#F5F7FA] transition-colors"
              >
                <Linkedin size={14} className="text-[#4295FF]" />
                <span>ChroniqAI</span>
                <ArrowUpRight size={12} className="text-[#738198]" />
              </a>
              <span aria-hidden="true" className="text-[#1B2738]">·</span>
              <a
                href="https://www.linkedin.com/in/vedansh-pandey/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-[44px] md:min-h-0 text-xs font-medium text-[#A0AEC0] hover:text-[#F5F7FA] transition-colors"
              >
                Vedansh Pandey
              </a>
              <span aria-hidden="true" className="text-[#1B2738]">·</span>
              <a
                href="https://www.linkedin.com/in/abhayrawat15/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-[44px] md:min-h-0 text-xs font-medium text-[#A0AEC0] hover:text-[#F5F7FA] transition-colors"
              >
                Abhay Rawat
              </a>
            </div>
          </div>

          {/* Mobile 2-Column Grouped Links / Desktop Columns 2 & 3 */}
          <div className="grid grid-cols-2 gap-6 md:contents">
            {/* Column 2: System & Tools */}
            <div className="md:col-span-3 space-y-3 sm:space-y-4">
              <h4 className="font-sans text-xs font-semibold text-[#A0AEC0] tracking-[0.02em]">
                Gravity System
              </h4>
              <ul className="space-y-1 sm:space-y-3">
                {footerLinks.platform.map((link) => (
                  <li key={link.name}>
                    {link.isInternal ? (
                      <Link
                        to={link.href}
                        className="inline-flex items-center min-h-[40px] sm:min-h-0 font-sans text-sm text-[#A0AEC0] hover:text-[#F5F7FA] transition-colors"
                      >
                        {link.name}
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        className="inline-flex items-center min-h-[40px] sm:min-h-0 font-sans text-sm text-[#A0AEC0] hover:text-[#F5F7FA] transition-colors"
                      >
                        {link.name}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Proof & Insights */}
            <div className="md:col-span-4 flex flex-col justify-between gap-6 sm:gap-8">
              <div className="space-y-3 sm:space-y-4">
                <h4 className="font-sans text-xs font-semibold text-[#A0AEC0] tracking-[0.02em]">
                  Proof &amp; Perspectives
                </h4>
                <ul className="space-y-1 sm:space-y-3">
                  {footerLinks.evidence.map((link) => (
                    <li key={link.name}>
                      <Link
                        to={link.href}
                        className="inline-flex items-center min-h-[40px] sm:min-h-0 font-sans text-sm text-[#A0AEC0] hover:text-[#F5F7FA] transition-colors"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="hidden md:flex items-center gap-3 pt-2">
                <ChroniqBrandLogo
                  variant="symbol-svg"
                  alt="ChroniqAI Orbital Symbol"
                  className="w-6 h-6 opacity-85"
                />
                <span className="font-sans text-xs text-[#738198]">
                  Built for high-trust B2B founders
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="border-t border-[#1B2738] mt-8 sm:mt-12 pt-5 sm:pt-7 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-4">
          <p className="font-sans text-xs text-[#738198]">
            © {new Date().getFullYear()} ChroniqAI. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <Link
              to="/privacy"
              className="inline-flex items-center min-h-[44px] sm:min-h-0 font-sans text-xs text-[#A0AEC0] hover:text-[#F5F7FA] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="inline-flex items-center min-h-[44px] sm:min-h-0 font-sans text-xs text-[#A0AEC0] hover:text-[#F5F7FA] transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>

      {/* Full-Width Architectural Background-Removed Footer Logo */}
      <div
        aria-hidden="true"
        className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl pt-2 pb-6 sm:pb-10 select-none pointer-events-none"
      >
        <div
          className="relative w-full h-[88px] sm:h-[140px] lg:h-[190px] flex items-center justify-center overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.55) 70%, rgba(0,0,0,0.12) 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.55) 70%, rgba(0,0,0,0.12) 100%)",
          }}
        >
          <img
            src="/branding/ChroniqAI Website footer logo..png"
            alt=""
            loading="lazy"
            draggable={false}
            className="w-[108%] sm:w-full max-w-6xl h-auto object-contain mix-blend-screen brightness-[0.95] contrast-[1.2] opacity-[0.26] sm:opacity-[0.3]"
          />
        </div>
      </div>
    </footer>
  );
}

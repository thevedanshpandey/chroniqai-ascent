import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, ArrowRight } from "lucide-react";
import { ChroniqBrandLogo } from "@/components/chroniq/ChroniqBrandLogo";
import { LuxuryButton } from "@/components/ui/luxury-button";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Gravity", href: "/gravity", matchPath: "/gravity" },
  { name: "Process", href: "/#process", matchHash: "#process" },
  { name: "Results", href: "/#case-studies", matchHash: "#case-studies" },
  { name: "Calculator", href: "/#calculator", matchHash: "#calculator" },
  { name: "How We Think", href: "/how-we-think", matchPath: "/how-we-think" },
  { name: "Resources", href: "/resources", matchPath: "/resources" },
];

const HOME_SECTION_IDS = ["process", "case-studies", "calculator"] as const;

interface NavbarProps {
  onBookStrategyCall?: () => void;
}

export function Navbar({ onBookStrategyCall }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState<string>("");
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 24);
      // Never leave a section link active while viewing the top hero area
      if (y < 360) {
        setActiveHash("");
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (location.pathname !== "/") {
      setActiveHash("");
      return;
    }

    const updateFromScrollSpy = () => {
      if (window.scrollY < 360) {
        setActiveHash("");
        return;
      }

      const midpoint = window.innerHeight * 0.38;
      let matched = "";

      for (const id of HOME_SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= midpoint && rect.bottom >= 140) {
          matched = `#${id}`;
        }
      }

      setActiveHash(matched);
    };

    updateFromScrollSpy();
    window.addEventListener("scroll", updateFromScrollSpy, { passive: true });
    window.addEventListener("resize", updateFromScrollSpy, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateFromScrollSpy);
      window.removeEventListener("resize", updateFromScrollSpy);
    };
  }, [location.pathname]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const lenis = (
      window as unknown as { __lenis?: { stop: () => void; start: () => void } }
    ).__lenis;

    if (!isMobileMenuOpen) {
      document.body.style.overflow = "";
      lenis?.start();
      return;
    }

    document.body.style.overflow = "hidden";
    lenis?.stop();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      lenis?.start();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
        isScrolled ? "pt-2.5 sm:pt-3 px-3 sm:px-6" : "pt-0 px-0"
      )}
    >
      <nav
        aria-label="Primary navigation"
        className={cn(
          "mx-auto transition-all duration-300",
          isScrolled
            ? "max-w-7xl rounded-2xl bg-[#05080F]/92 backdrop-blur-xl border border-[#1B2738] shadow-[0_16px_48px_-16px_rgba(0,0,0,0.85)] px-4 sm:px-6"
            : "container max-w-7xl px-4 sm:px-6 lg:px-8 border-b border-transparent bg-gradient-to-b from-[#05080F]/85 to-transparent"
        )}
      >
        <div
          className={cn(
            "flex items-center justify-between gap-6 lg:gap-8 transition-all duration-300",
            isScrolled ? "h-14 sm:h-16" : "h-16 sm:h-[72px]"
          )}
        >
          {/* Zone 1: Official ChroniqAI Wordmark */}
          <Link
            to="/"
            className="inline-flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4295FF] rounded-lg"
            aria-label="ChroniqAI Home"
          >
            <ChroniqBrandLogo variant="navbar" alt="ChroniqAI" />
          </Link>

          {/* Zone 2: Single-Line Navigation Links */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-7">
            {navLinks.map((link) => {
              const isActive = link.matchPath
                ? location.pathname === link.matchPath ||
                  (link.matchPath !== "/" && location.pathname.startsWith(link.matchPath))
                : location.pathname === "/" && activeHash === link.matchHash;

              return link.href.startsWith("/#") ? (
                <a
                  key={link.name}
                  href={link.href}
                  data-active={isActive}
                  className={cn(
                    "font-sans text-[13.5px] font-medium tracking-tight animated-underline transition-colors duration-200 whitespace-nowrap shrink-0",
                    isActive
                      ? "text-[#F5F7FA]"
                      : "text-[#A0AEC0] hover:text-[#F5F7FA]"
                  )}
                >
                  {link.name}
                </a>
              ) : (
                <Link
                  key={link.name}
                  to={link.href}
                  data-active={isActive}
                  className={cn(
                    "font-sans text-[13.5px] font-medium tracking-tight animated-underline transition-colors duration-200 whitespace-nowrap shrink-0",
                    isActive
                      ? "text-[#F5F7FA]"
                      : "text-[#A0AEC0] hover:text-[#F5F7FA]"
                  )}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Zone 3: Single Primary Action */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <LuxuryButton
              type="button"
              variant="primary"
              size="sm"
              onClick={onBookStrategyCall}
              className="flex items-center gap-1.5 rounded-lg whitespace-nowrap shrink-0"
            >
              <span>Book a Free Strategy Call</span>
              <ArrowRight size={14} />
            </LuxuryButton>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center text-[#F5F7FA] rounded-lg hover:bg-[#0C1320] transition-colors cursor-pointer"
            aria-label={isMobileMenuOpen ? "Close Navigation Menu" : "Open Navigation Menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden mx-3 mt-2 rounded-2xl bg-[#05080F]/95 backdrop-blur-xl border border-[#1B2738] shadow-2xl overflow-y-auto max-h-[calc(100dvh-5.5rem)] overscroll-contain"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) =>
                link.href.startsWith("/#") ? (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="font-sans text-base font-medium min-h-[44px] px-3 flex items-center justify-between text-[#A0AEC0] hover:text-[#F5F7FA] hover:bg-[#0C1320] rounded-xl transition-colors"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight size={15} className="text-[#8A99AD]" />
                  </a>
                ) : (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="font-sans text-base font-medium min-h-[44px] px-3 flex items-center justify-between text-[#A0AEC0] hover:text-[#F5F7FA] hover:bg-[#0C1320] rounded-xl transition-colors"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight size={15} className="text-[#8A99AD]" />
                  </Link>
                )
              )}

              <div className="pt-3 mt-2 border-t border-[#1B2738] flex flex-col gap-2">
                <LuxuryButton
                  type="button"
                  variant="primary"
                  size="default"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onBookStrategyCall?.();
                  }}
                  className="w-full flex items-center justify-center gap-2"
                >
                  <span>Book a Free Strategy Call</span>
                  <ArrowRight size={15} />
                </LuxuryButton>
                <Link
                  to="/gravity"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <LuxuryButton
                    variant="outline"
                    size="default"
                    className="w-full flex items-center justify-center gap-2"
                  >
                    <span>Explore Gravity</span>
                    <ArrowUpRight size={15} />
                  </LuxuryButton>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

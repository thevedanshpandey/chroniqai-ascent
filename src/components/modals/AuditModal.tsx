import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, ArrowRight, Shield, Building2, Mail, User, Target } from "lucide-react";
import { LuxuryButton } from "@/components/ui/luxury-button";

// [FORM_LINK] Placeholder for Google Form URL
export const FORM_LINK = "https://docs.google.com/forms/d/e/1FAIpQLSc-placeholder/viewform"; // [FORM_LINK]

interface AuditModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialScore?: number;
}

export function AuditModal({ isOpen, onClose, initialScore }: AuditModalProps) {
  const [step, setStep] = useState<"form" | "success">("form");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    website: "",
    offerTicketSize: "$2,500 - $10,000",
    linkedinAccounts: "2 Accounts (Recommended)",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const lenis = (
      window as unknown as { __lenis?: { stop: () => void; start: () => void } }
    ).__lenis;

    document.body.style.overflow = "hidden";
    lenis?.stop();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      lenis?.start();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setStep("success");
    }, 700);
  };

  const handleReset = () => {
    setStep("form");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="audit-modal-title"
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#03060D]/85 backdrop-blur-md"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-2xl max-h-[92dvh] overflow-y-auto overscroll-contain rounded-2xl border border-[rgba(148,163,184,0.18)] bg-[#080F1C] p-5 sm:p-6 md:p-8 shadow-[0_28px_72px_-18px_rgba(0,0,0,0.9)]"
        >
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-3.5 right-3.5 sm:top-5 sm:right-5 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-[#9CA9BC] hover:text-[#F5F7FA] hover:bg-[#111C2C] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4295FF]"
          >
            <X size={20} />
          </button>

          {step === "form" ? (
            <div>
              {/* Header */}
              <div className="mb-6 pr-10">
                <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#53A8FF] mb-2">
                  ChroniqAI Gravity · Strategy Session &amp; Pipeline Audit
                </div>
                <h3
                  id="audit-modal-title"
                  className="text-xl sm:text-2xl md:text-3xl font-display font-semibold text-[#F5F7FA] mb-2"
                >
                  Book a Free Strategy Session With Our Founders
                </h3>
                <p className="text-[#9CA9BC] text-sm sm:text-base leading-relaxed">
                  Book a free strategy session with our founders, Vedansh and Abhay, and get a complimentary pipeline audit to diagnose your high-ticket B2B client acquisition bottlenecks.
                </p>

                {initialScore && (
                  <div className="mt-4 p-3 rounded-lg bg-[#0066FF]/10 border border-[#53A8FF]/30 flex items-center justify-between gap-2">
                    <span className="text-xs text-[#9CA9BC]">Your Pipeline Readiness Score:</span>
                    <span className="font-mono font-bold text-[#53A8FF] text-sm tabular-nums">{initialScore}/100 — High Fit</span>
                  </div>
                )}
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4 text-left">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-foreground/80 mb-1.5">
                      Your Full Name
                    </label>
                    <div className="relative">
                      <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                      <input
                        type="text"
                        required
                        autoComplete="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alex Morgan"
                        className="w-full min-h-[44px] bg-secondary/40 border border-border rounded-lg pl-9 pr-4 py-2.5 text-base sm:text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/60 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-foreground/80 mb-1.5">
                      Work Email
                    </label>
                    <div className="relative">
                      <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                      <input
                        type="email"
                        required
                        autoComplete="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alex@company.com"
                        className="w-full min-h-[44px] bg-secondary/40 border border-border rounded-lg pl-9 pr-4 py-2.5 text-base sm:text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/60 transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-foreground/80 mb-1.5">
                      Company Name / Website
                    </label>
                    <div className="relative">
                      <Building2 size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                      <input
                        type="text"
                        required
                        autoComplete="organization"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Acme Corp (acme.com)"
                        className="w-full min-h-[44px] bg-secondary/40 border border-border rounded-lg pl-9 pr-4 py-2.5 text-base sm:text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/60 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-foreground/80 mb-1.5">
                      High-Ticket Offer Size (Deal Value)
                    </label>
                    <select
                      value={formData.offerTicketSize}
                      onChange={(e) => setFormData({ ...formData, offerTicketSize: e.target.value })}
                      className="w-full min-h-[44px] bg-secondary/40 border border-border rounded-lg px-3 py-2.5 text-base sm:text-sm text-foreground focus:outline-none focus:border-primary/60 transition-colors"
                    >
                      <option value="$2,500 - $5,000">$2,500 - $5,000</option>
                      <option value="$5,000 - $15,000">$5,000 - $15,000</option>
                      <option value="$15,000 - $50,000">$15,000 - $50,000</option>
                      <option value="$50,000+">$50,000+ Enterprise ACV</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-foreground/80 mb-1.5">
                    Available LinkedIn Accounts for Team (At least 2 required)
                  </label>
                  <div className="relative">
                    <Target size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <select
                      value={formData.linkedinAccounts}
                      onChange={(e) => setFormData({ ...formData, linkedinAccounts: e.target.value })}
                      className="w-full min-h-[44px] bg-secondary/40 border border-border rounded-lg pl-9 pr-4 py-2.5 text-base sm:text-sm text-foreground focus:outline-none focus:border-primary/60 transition-colors"
                    >
                      <option value="2 Accounts (Recommended)">2 LinkedIn Accounts (Standard Safe Volume)</option>
                      <option value="3-4 Accounts">3-4 LinkedIn Accounts (Accelerated Scale)</option>
                      <option value="5+ Accounts">5+ LinkedIn Accounts (Enterprise Team Volume)</option>
                    </select>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1.5">
                    Using 2+ accounts allows human-like pacing and daily safety caps while booking 6-10+ meetings/month.
                  </p>
                </div>

                <div className="pt-3">
                  <LuxuryButton
                    type="submit"
                    variant="platinum"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="animate-spin rounded-full h-4 w-4 border-2 border-obsidian border-t-transparent" />
                        Scheduling Strategy Session...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        Book a Free Strategy Call
                        <ArrowRight size={18} />
                      </span>
                    )}
                  </LuxuryButton>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-2 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1 text-[11px]">
                    <Shield size={12} className="text-[#27D9A1]" />
                    100% confidential. Human review by our founders.
                  </span>
                  {!FORM_LINK.includes("placeholder") && (
                    <a
                      href={FORM_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] text-[#A0AEC0] hover:text-[#F5F7FA] underline"
                    >
                      Open application form directly →
                    </a>
                  )}
                </div>
              </form>
            </div>
          ) : (
            <div className="py-8 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
                <CheckCircle2 size={36} />
              </div>
              <h3 className="text-2xl font-luxury text-white">Strategy Session Request Received</h3>
              <p className="text-muted-foreground text-sm max-w-md mx-auto leading-relaxed">
                Thank you, <span className="text-foreground font-semibold">{formData.name}</span>. Vedansh Pandey, Abhay Rawat, and the Gravity team are personally reviewing your offer and market fit for <span className="text-foreground font-semibold">{formData.company}</span>.
              </p>
              <p className="text-xs text-muted-foreground/90 max-w-sm mx-auto">
                We will email <span className="text-platinum font-mono font-semibold">{formData.email}</span> within 24 hours to schedule your strategy session and deliver your free pipeline audit.
              </p>

              <div className="pt-4">
                <LuxuryButton variant="outline" size="sm" onClick={handleReset}>
                  Close & Return
                </LuxuryButton>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

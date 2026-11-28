import { lazy, Suspense, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { LuxuryButton } from "@/components/ui/luxury-button";
import { FORM_LINK } from "@/components/modals/AuditModal";

gsap.registerPlugin(ScrollTrigger);

const GravityPersistentBlackHole = lazy(() =>
  import("@/components/gravity/GravityPersistentBlackHole").then((m) => ({
    default: m.GravityPersistentBlackHole,
  }))
);

interface GravityHeroAndPhilosophyProps {
  onBookStrategyCall: () => void;
}

export function GravityHeroAndPhilosophy({
  onBookStrategyCall,
}: GravityHeroAndPhilosophyProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasBoxRef = useRef<HTMLDivElement | null>(null);
  const heroSlotRef = useRef<HTMLDivElement | null>(null);
  const philosophySlotRef = useRef<HTMLDivElement | null>(null);
  const mobileSlotRef = useRef<HTMLDivElement | null>(null);
  const philosophyTextRef = useRef<HTMLDivElement | null>(null);
  const scrollProgressRef = useRef<number>(0);
  const mouseOffsetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const scrollToDeliverables = () => {
    const el = document.getElementById("deliverables");
    if (!el) return;
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: HTMLElement) => void } })
      .__lenis;
    if (lenis) {
      lenis.scrollTo(el);
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    const canvasBox = canvasBoxRef.current;
    if (!wrapper || !canvasBox) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ctx: gsap.Context | null = null;

    const buildChoreography = () => {
      if (ctx) {
        ctx.revert();
        ctx = null;
      }

      const isDesktop = window.innerWidth >= 1024;
      const wrapRect = wrapper.getBoundingClientRect();

      ctx = gsap.context(() => {
        if (isDesktop && heroSlotRef.current && philosophySlotRef.current) {
          const heroRect = heroSlotRef.current.getBoundingClientRect();
          const philRect = philosophySlotRef.current.getBoundingClientRect();

          const baseSize = 520;
          const heroCenterX = heroRect.left - wrapRect.left + heroRect.width * 0.5;
          const heroCenterY = heroRect.top - wrapRect.top + heroRect.height * 0.5;
          const philCenterX = philRect.left - wrapRect.left + philRect.width * 0.5;
          const philCenterY = philRect.top - wrapRect.top + philRect.height * 0.5;

          // Center waypoint strictly inside the open transition band between Hero and Philosophy
          const midX = wrapRect.width * 0.5;
          const midY = heroCenterY + (philCenterY - heroCenterY) * 0.52;

          const startScale = heroRect.width / baseSize;
          const midScale = Math.min(0.94, (startScale + 1) * 0.52);
          const endScale = philRect.width / baseSize;

          const startX = heroCenterX - baseSize * 0.5;
          const startY = heroCenterY - baseSize * 0.5;
          const midTargetX = midX - baseSize * 0.5;
          const midTargetY = midY - baseSize * 0.5;
          const endX = philCenterX - baseSize * 0.5;
          const endY = philCenterY - baseSize * 0.5;

          gsap.set(canvasBox, {
            width: baseSize,
            height: baseSize,
            x: startX,
            y: startY,
            scale: startScale,
            transformOrigin: "center center",
          });

          if (reduced) {
            scrollProgressRef.current = 0;
            return;
          }

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: wrapper,
              start: "top top",
              end: "bottom bottom-=120",
              scrub: 1.4,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                scrollProgressRef.current = self.progress;
              },
            },
          });

          // Right (Hero) -> Center -> Left (Philosophy)
          tl.to(canvasBox, {
            x: midTargetX,
            y: midTargetY,
            scale: midScale,
            duration: 0.48,
            ease: "power1.inOut",
          }).to(canvasBox, {
            x: endX,
            y: endY,
            scale: endScale,
            duration: 0.52,
            ease: "power2.out",
          });

          if (philosophyTextRef.current) {
            gsap.fromTo(
              philosophyTextRef.current,
              { y: 18, opacity: 0.55 },
              {
                y: 0,
                opacity: 1,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: philosophyTextRef.current,
                  start: "top 86%",
                  end: "top 52%",
                  scrub: 1.2,
                },
              }
            );
          }
        } else if (mobileSlotRef.current) {
          // Larger centered vertical motion on mobile & tablet (no horizontal travel)
          const mobRect = mobileSlotRef.current.getBoundingClientRect();
          const size = Math.min(340, Math.max(260, mobRect.width));
          const x = mobRect.left - wrapRect.left + (mobRect.width - size) * 0.5;
          const y = mobRect.top - wrapRect.top + (mobRect.height - size) * 0.5;

          gsap.set(canvasBox, {
            width: size,
            height: size,
            x,
            y,
            scale: 1,
            transformOrigin: "center center",
          });

          if (reduced) {
            scrollProgressRef.current = 0;
            return;
          }

          gsap.fromTo(
            canvasBox,
            { y: y - 6, scale: 0.96 },
            {
              y: y + 14,
              scale: 1.04,
              ease: "none",
              scrollTrigger: {
                trigger: wrapper,
                start: "top top",
                end: "center top",
                scrub: 1.4,
                onUpdate: (self) => {
                  scrollProgressRef.current = self.progress;
                },
              },
            }
          );
        }
      }, wrapperRef);
    };

    buildChoreography();

    const resizeObs = new ResizeObserver(() => {
      buildChoreography();
    });
    resizeObs.observe(wrapper);

    return () => {
      resizeObs.disconnect();
      if (ctx) ctx.revert();
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = wrapperRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0 || rect.height <= 0) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseOffsetRef.current = { x: nx, y: ny };
  };

  const handlePointerLeave = () => {
    mouseOffsetRef.current = { x: 0, y: 0 };
  };

  return (
    <div
      ref={wrapperRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative bg-[#05080F] overflow-x-clip"
    >
      {/* Subtle top atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[min(980px,120vw)] h-[460px] bg-[radial-gradient(ellipse_at_50%_20%,rgba(0,102,255,0.14),transparent_72%)]"
      />

      {/* Single Persistent WebGL Black Hole Layer (Moves cleanly between Hero and Philosophy slots) */}
      <div
        ref={canvasBoxRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-[5] will-change-transform"
      >
        <Suspense
          fallback={
            <img
              src="/assets/gravity-black-hole-fallback.png"
              alt=""
              className="w-full h-full object-contain"
            />
          }
        >
          <GravityPersistentBlackHole
            scrollProgressRef={scrollProgressRef}
            mouseOffsetRef={mouseOffsetRef}
            viewportTriggerRef={wrapperRef}
          />
        </Suspense>
      </div>

      {/* SECTION 1: HERO */}
      <section className="relative z-10 pt-28 pb-12 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-24 text-left">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
            {/* Hero Copy (Left) */}
            <div className="lg:col-span-6 space-y-6 relative z-20">
              <div className="font-sans text-xs sm:text-sm font-medium text-[#4295FF]">
                Gravity by ChroniqAI
              </div>

              <h1
                className="font-display font-semibold tracking-[-0.03em] leading-[1.06] text-[#F5F7FA] [text-wrap:balance]"
                style={{ fontSize: "clamp(2.35rem, 4.3vw, 4rem)" }}
              >
                Stop chasing clients.
                <span className="block text-platinum-gradient mt-1.5">
                  Let them fall into your calendar.
                </span>
              </h1>

              <p className="font-sans text-base sm:text-lg text-[#BFC9D8] leading-[1.7] max-w-xl">
                We find your ideal clients, start conversations on your behalf and book qualified sales calls directly on your calendar. You focus on closing. We handle the rest.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <a
                  href={FORM_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    if (FORM_LINK.includes("placeholder")) {
                      e.preventDefault();
                      onBookStrategyCall();
                    }
                  }}
                  className="w-full sm:w-auto"
                >
                  <LuxuryButton
                    type="button"
                    variant="primary"
                    size="lg"
                    className="w-full sm:w-auto min-h-[48px] shadow-[0_12px_36px_-8px_rgba(0,102,255,0.65)]"
                  >
                    <span>Book a Free Strategy Call</span>
                    <ArrowRight size={17} />
                  </LuxuryButton>
                </a>

                <LuxuryButton
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={scrollToDeliverables}
                  className="w-full sm:w-auto min-h-[48px]"
                >
                  <span>See What We Handle</span>
                </LuxuryButton>
              </div>
            </div>

            {/* Hero Black Hole Target Slot (Larger Desktop 380-440px Right / Mobile 280-340px Centered) */}
            <div className="lg:col-span-6 flex items-center justify-center">
              <div
                ref={heroSlotRef}
                className="hidden lg:block w-[380px] h-[380px] xl:w-[440px] xl:h-[440px]"
                aria-hidden="true"
              />
              <div
                ref={mobileSlotRef}
                className="lg:hidden w-[280px] h-[280px] sm:w-[340px] sm:h-[340px]"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Open Transition Corridor on Desktop so Black Hole crosses Center without touching text */}
      <div className="hidden lg:block h-32 xl:h-40" aria-hidden="true" />

      {/* SECTION 2: GRAVITY PHILOSOPHY */}
      <section
        id="why-gravity"
        className="relative z-10 py-14 sm:py-20 lg:py-24 text-left scroll-mt-24"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Desktop Left Slot where Persistent Black Hole settles at ~470-540px */}
            <div className="hidden lg:flex lg:col-span-6 items-center justify-center">
              <div
                ref={philosophySlotRef}
                className="w-[460px] h-[460px] xl:w-[540px] xl:h-[540px]"
                aria-hidden="true"
              />
            </div>

            {/* Philosophy Copy (Right on Desktop, Full-width on Mobile) */}
            <div
              ref={philosophyTextRef}
              className="lg:col-span-6 space-y-5 relative z-20"
            >
              <div className="font-sans text-xs sm:text-sm font-medium text-[#4295FF]">
                Why We Call It Gravity
              </div>

              <h2
                className="font-display font-semibold tracking-[-0.03em] leading-[1.06] text-[#F5F7FA] [text-wrap:balance]"
                style={{ fontSize: "clamp(2.1rem, 3.8vw, 3.4rem)" }}
              >
                Attract. Don&apos;t chase.
              </h2>

              <p className="font-sans text-base sm:text-lg text-[#BFC9D8] leading-[1.7] max-w-lg">
                Just like gravity pulls everything towards it, we build a system that brings the right clients to you.
              </p>

              <p className="font-sans text-base text-[#9FB0C7] leading-[1.7] max-w-lg">
                Instead of chasing cold leads one by one, clear positioning and thoughtful LinkedIn conversations draw interested buyers straight onto your calendar.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

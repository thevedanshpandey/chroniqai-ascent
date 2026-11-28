import { cn } from "@/lib/utils";

export type ChroniqLogoVariant =
  | "navbar"
  | "footer"
  | "hero"
  | "overlay-white"
  | "symbol"
  | "symbol-svg";

interface ChroniqBrandLogoProps {
  variant?: ChroniqLogoVariant;
  className?: string;
  alt?: string;
}

export function ChroniqBrandLogo({
  variant = "navbar",
  className,
  alt = "ChroniqAI",
}: ChroniqBrandLogoProps) {
  if (variant === "navbar") {
    return (
      <span
        className={cn(
          "relative inline-flex items-center justify-start overflow-hidden select-none shrink-0 w-[144px] sm:w-[164px] h-[32px] sm:h-[36px]",
          className
        )}
      >
        <img
          src="/branding/CHRONIQAI Website navbar logo..png"
          alt={alt}
          referrerPolicy="no-referrer"
          draggable={false}
          className="w-[172px] sm:w-[196px] h-auto max-w-none -ml-[12px] sm:-ml-[14px] object-contain mix-blend-screen brightness-[0.9] contrast-[1.18] pointer-events-none"
        />
      </span>
    );
  }

  if (variant === "footer") {
    return (
      <span
        className={cn(
          "relative inline-flex items-center justify-start overflow-hidden select-none shrink-0 w-[166px] sm:w-[188px] h-[38px] sm:h-[42px]",
          className
        )}
      >
        <img
          src="/branding/ChroniqAI Website footer logo..png"
          alt={alt}
          referrerPolicy="no-referrer"
          draggable={false}
          className="w-[196px] sm:w-[222px] h-auto max-w-none -ml-[15px] sm:-ml-[17px] object-contain mix-blend-screen brightness-[0.9] contrast-[1.18] pointer-events-none"
        />
      </span>
    );
  }

  if (variant === "hero") {
    return (
      <span
        className={cn(
          "relative inline-flex items-center justify-center overflow-hidden select-none shrink-0",
          className
        )}
      >
        <img
          src="/branding/ChroniqAI Website hero logo..png"
          alt={alt}
          referrerPolicy="no-referrer"
          draggable={false}
          className="w-full h-auto object-contain mix-blend-screen brightness-[0.9] contrast-[1.18] pointer-events-none"
        />
      </span>
    );
  }

  if (variant === "overlay-white") {
    return (
      <img
        src="/branding/CHRONIQAI Pure white monochrome logo..png"
        alt={alt}
        referrerPolicy="no-referrer"
        draggable={false}
        className={cn(
          "block select-none object-contain mix-blend-screen brightness-[0.9] contrast-[1.18]",
          className
        )}
      />
    );
  }

  if (variant === "symbol") {
    return (
      <img
        src="/branding/Chroniqai Standalone symbol.png"
        alt={alt}
        referrerPolicy="no-referrer"
        draggable={false}
        className={cn(
          "block select-none object-contain mix-blend-screen brightness-[0.9] contrast-[1.18]",
          className
        )}
      />
    );
  }

  return (
    <img
      src="/branding/chroniqai_standalone_symbol.svg"
      alt={alt}
      referrerPolicy="no-referrer"
      draggable={false}
      className={cn("block select-none object-contain", className)}
    />
  );
}

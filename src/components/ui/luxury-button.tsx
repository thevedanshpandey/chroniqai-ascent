import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const luxuryButtonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-center text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#53A8FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#03060D] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:scale-[0.99]",
  {
    variants: {
      variant: {
        primary:
          "bg-[#0066FF] text-[#F5F7FA] hover:bg-[#1A75FF] font-sans font-semibold tracking-tight shadow-[0_0_32px_-8px_rgba(0,102,255,0.65)]",
        ghost:
          "text-[#BFC9D8] hover:text-[#F5F7FA] hover:bg-[#111C2C]/70 font-sans",
        outline:
          "border border-[rgba(148,163,184,0.22)] bg-[#080F1C]/60 text-[#F5F7FA] hover:border-[#53A8FF]/60 hover:bg-[#0D1523] font-sans",
        platinum:
          "bg-[#F5F7FA] text-[#03060D] font-sans font-semibold tracking-tight hover:bg-white shadow-[0_0_28px_-10px_rgba(83,168,255,0.55)]",
        link:
          "text-[#53A8FF] underline-offset-4 hover:underline font-sans",
      },
      size: {
        default: "min-h-11 px-6 py-2.5 rounded-lg",
        sm: "min-h-9 px-4 py-2 text-xs sm:text-sm rounded-lg",
        lg: "min-h-12 px-7 py-3.5 text-sm sm:text-base rounded-xl",
        icon: "h-10 w-10 rounded-lg",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface LuxuryButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof luxuryButtonVariants> {
  asChild?: boolean;
}

const LuxuryButton = React.forwardRef<HTMLButtonElement, LuxuryButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(luxuryButtonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
LuxuryButton.displayName = "LuxuryButton";

export { LuxuryButton, luxuryButtonVariants };

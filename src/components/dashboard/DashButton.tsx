import { forwardRef } from "react";
import { cn } from "@/lib/cn";

type Variant = "dark" | "outline" | "danger" | "danger-outline" | "light" | "night";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  dark: "bg-ink-900 text-white hover:bg-[#2a2930]",
  outline: "border border-line bg-white text-ink-900 hover:bg-surface-paper",
  danger: "bg-[#d94848] text-white hover:bg-[#c93d3d]",
  "danger-outline": "border border-[#d94848] bg-white text-[#d94848] hover:bg-[#fff5f5]",
  light: "bg-white text-ink-900 hover:bg-[#f3f2f0]",
  night: "bg-night text-ink-200",
};

// Outline buttons are 2px taller than filled ones in the design (the 1px border sits outside the fill height).
const sizes: Record<Size, string> = {
  sm: "rounded-[10px] px-3.5 text-[13px] leading-[16.9px]",
  md: "rounded-[10px] px-[18px] text-sm leading-[18.2px]",
  lg: "rounded-xl px-[22px] text-[15px] leading-[19.5px]",
};

const heights: Record<Size, [string, string]> = {
  sm: ["h-[33px]", "h-[35px]"],
  md: ["h-10", "h-[42px]"],
  lg: ["h-12", "h-12"],
};

export interface DashButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

/** Dashboard buttons (Geist 600, 10px radius) as used across the bookings frames. */
export const DashButton = forwardRef<HTMLButtonElement, DashButtonProps>(function DashButton(
  { variant = "dark", size = "sm", className, type = "button", ...rest },
  ref,
) {
  const outlined = variant === "outline" || variant === "danger-outline";
  return (
    <button
      ref={ref}
      type={type}
      className={cn(
        "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ink-900/25 focus-visible:ring-offset-1 disabled:cursor-not-allowed",
        sizes[size],
        heights[size][outlined ? 1 : 0],
        variants[variant],
        className,
      )}
      {...rest}
    />
  );
});

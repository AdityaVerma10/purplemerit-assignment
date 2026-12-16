import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "brand" | "muted" | "outline" | "ghost" | "danger";
type Size = "lg" | "md" | "sm";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  /** Request in flight: keeps the variant colour, blocks clicks. */
  loading?: boolean;
  fullWidth?: boolean;
}

const variants: Record<Variant, string> = {
  primary: "bg-ink-900 text-white hover:bg-[#2a2930] active:bg-black",
  brand: "bg-brand text-white hover:bg-[#4d24f0]",
  muted: "bg-[#8a8a94] text-white",
  outline: "bg-white text-ink-900 border border-line hover:bg-surface-paper",
  ghost: "bg-transparent text-ink-600 hover:text-ink-900",
  danger: "bg-danger-soft text-white hover:bg-[#d93d42]",
};

const sizes: Record<Size, string> = {
  // 48px tall, 8px radius, 16/24 label — the "Button" component in the auth flow.
  lg: "h-12 rounded-lg px-6 text-base leading-6 font-semibold",
  // 35px tall, 10px radius, 13px label — dashboard buttons.
  md: "h-[35px] rounded-[10px] px-3.5 text-[13px] leading-[16.9px] font-semibold",
  sm: "h-[33px] rounded-[10px] px-3.5 text-[13px] leading-[16.9px] font-semibold",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "lg", loading, fullWidth, disabled, className, children, type = "button", ...rest },
  ref,
) {
  const isDisabled = disabled || loading;
  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={cn(
        "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap transition-colors duration-150",
        "outline-none focus-visible:ring-2 focus-visible:ring-ink-900/25 focus-visible:ring-offset-2",
        sizes[size],
        disabled && variant !== "muted" ? "cursor-not-allowed bg-disabled text-ink-300" : variants[variant],
        loading && "cursor-wait opacity-85",
        fullWidth && "w-full",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
});

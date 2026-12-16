"use client";

import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
  /** Element rendered inside the field on the right (e.g. password eye toggle). */
  trailing?: ReactNode;
  /** Use Inter instead of Geist (the profile form is set in Inter). */
  inter?: boolean;
  /** Thinner 1px error border used by the "weak password" frame. */
  thinError?: boolean;
  wrapperClassName?: string;
}

/**
 * 56px input from the design system: white, 1px #E2E0E6 border, 8px radius,
 * 16px horizontal padding, 16/24 text. Error state uses a 1.5px #DB332E border.
 */
export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { invalid, trailing, inter, thinError, className, wrapperClassName, ...rest },
  ref,
) {
  return (
    <div
      className={cn(
        "relative flex h-14 w-full items-center rounded-lg bg-white px-4 transition-shadow",
        invalid
          ? thinError
            ? "border border-danger"
            : "border-[1.5px] border-danger"
          : "border border-line focus-within:shadow-[0_0_0_3px_rgba(24,23,29,0.06)]",
        wrapperClassName,
      )}
    >
      <input
        ref={ref}
        aria-invalid={invalid || undefined}
        className={cn(
          "h-6 w-full min-w-0 bg-transparent text-base leading-6 text-ink-800 outline-none placeholder:text-ink-500",
          inter && "font-inter",
          trailing ? "pr-8" : undefined,
          className,
        )}
        {...rest}
      />
      {trailing ? <div className="absolute right-4 top-1/2 flex -translate-y-1/2 items-center">{trailing}</div> : null}
    </div>
  );
});

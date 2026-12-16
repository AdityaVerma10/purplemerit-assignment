"use client";

import { useRef } from "react";
import { cn } from "@/lib/cn";

const LENGTH = 6;

/**
 * Six 56×56 boxes spread across the row (Figma: SPACE_BETWEEN).
 * Supports typing, backspace navigation, arrow keys and pasting the whole code.
 */
export function OtpInput({
  value,
  onChange,
  invalid,
  describedBy,
  autoFocus,
}: {
  value: string;
  onChange: (next: string) => void;
  invalid?: boolean;
  describedBy?: string;
  autoFocus?: boolean;
}) {
  const refs = useRef<Array<HTMLInputElement | null>>([]);
  const digits = Array.from({ length: LENGTH }, (_, i) => value[i] ?? "");

  const focus = (i: number) => refs.current[Math.max(0, Math.min(LENGTH - 1, i))]?.focus();

  function setAt(i: number, char: string) {
    const next = digits.slice();
    next[i] = char;
    onChange(next.join("").slice(0, LENGTH));
  }

  return (
    <div className="flex justify-between gap-2" role="group" aria-label="Verification code" aria-describedby={describedBy}>
      {digits.map((d, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          value={d}
          inputMode="numeric"
          autoComplete={i === 0 ? "one-time-code" : "off"}
          autoFocus={autoFocus && i === 0}
          maxLength={1}
          aria-label={`Digit ${i + 1}`}
          aria-invalid={invalid || undefined}
          onFocus={(e) => e.currentTarget.select()}
          onChange={(e) => {
            const only = e.target.value.replace(/\D/g, "");
            if (only.length > 1) {
              // Autofill / paste into one box: spread across the row.
              onChange((value.slice(0, i) + only).slice(0, LENGTH));
              focus(i + only.length);
              return;
            }
            setAt(i, only);
            if (only) focus(i + 1);
          }}
          onKeyDown={(e) => {
            if (e.key === "Backspace" && !d) {
              e.preventDefault();
              setAt(i - 1, "");
              focus(i - 1);
            } else if (e.key === "ArrowLeft") focus(i - 1);
            else if (e.key === "ArrowRight") focus(i + 1);
          }}
          onPaste={(e) => {
            const pasted = e.clipboardData.getData("text").replace(/\D/g, "");
            if (!pasted) return;
            e.preventDefault();
            onChange(pasted.slice(0, LENGTH));
            focus(Math.min(pasted.length, LENGTH - 1));
          }}
          className={cn(
            "size-12 min-w-0 rounded-lg bg-white text-center font-inter text-xl font-medium leading-[24.2px] outline-none transition-shadow sm:size-14",
            invalid
              ? "border-[1.5px] border-danger text-danger"
              : "border border-line text-ink-950 focus:shadow-[0_0_0_3px_rgba(24,23,29,0.06)]",
          )}
        />
      ))}
    </div>
  );
}

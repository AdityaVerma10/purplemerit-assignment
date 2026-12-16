"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/cn";

/**
 * Accessible dialog: portal, focus trap-lite (focus moves in and is restored),
 * Escape to close, scroll lock, and a click-outside scrim.
 * `top-*` in className pins the dialog; otherwise it is vertically centred.
 */
export function Modal({
  children,
  onClose,
  labelledBy,
  className,
  scrim = "dark",
  dismissOnScrim = true,
}: {
  children: React.ReactNode;
  onClose: () => void;
  labelledBy: string;
  className?: string;
  scrim?: "dark" | "light";
  dismissOnScrim?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // Captured during render, before any child autoFocus moves focus into the dialog.
  const [opener] = useState(() => (typeof document === "undefined" ? null : (document.activeElement as HTMLElement | null)));

  useEffect(() => {
    const first =
      ref.current?.querySelector<HTMLElement>("[autofocus]") ??
      ref.current?.querySelector<HTMLElement>("button:not([disabled]), input, textarea, select, a[href]");
    // React's autoFocus focuses during commit (no DOM attribute), so respect it.
    if (!ref.current?.contains(document.activeElement)) first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && ref.current) {
        const items = ref.current.querySelectorAll<HTMLElement>(
          "button:not([disabled]), input:not([disabled]), textarea, select, a[href], [tabindex='0']",
        );
        if (!items.length) return;
        const firstEl = items[0];
        const lastEl = items[items.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      opener?.focus?.();
    };
  }, [onClose, opener]);

  const pinned = /\btop-/.test(className ?? "");

  return createPortal(
    <div className="fixed inset-0 z-50">
      <div
        aria-hidden
        onClick={dismissOnScrim ? onClose : undefined}
        className={cn("absolute inset-0 animate-fade-in", scrim === "dark" ? "bg-[#18171d]/45" : "bg-white/[0.17]")}
      />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        className={cn(
          "absolute left-1/2 flex -translate-x-1/2 flex-col items-center bg-white shadow-modal animate-fade-in",
          !pinned && "top-1/2 -translate-y-1/2",
          className,
        )}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
}

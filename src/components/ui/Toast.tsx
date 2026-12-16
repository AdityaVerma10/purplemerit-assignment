"use client";

import { Check } from "@phosphor-icons/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export type ToastData = { id: number; message: string; action?: { label: string; onClick: () => void } };

/** Green confirmation toast pinned 32px above the bottom of the viewport. */
export function useToast(duration = 4000) {
  const [toast, setToast] = useState<ToastData | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = useCallback(
    (message: string, action?: ToastData["action"]) => {
      if (timer.current) clearTimeout(timer.current);
      setToast({ id: Date.now(), message, action });
      timer.current = setTimeout(() => setToast(null), duration);
    },
    [duration],
  );

  const hide = useCallback(() => setToast(null), []);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  return { toast, show, hide };
}

export function Toast({ toast, onDismiss }: { toast: ToastData | null; onDismiss: () => void }) {
  if (!toast || typeof document === "undefined") return null;
  return createPortal(
    <div
      key={toast.id}
      role="status"
      aria-live="polite"
      className="fixed bottom-8 left-1/2 z-[60] flex max-w-[calc(100vw-32px)] -translate-x-1/2 items-center gap-3 rounded-xl bg-success-strong px-4 py-3 text-white shadow-[0_8px_24px_rgba(0,0,0,0.25)] animate-toast-in"
    >
      <Check size={16} weight="bold" aria-hidden className="shrink-0" />
      <span className="text-[13px] font-medium leading-[16.9px]">{toast.message}</span>
      {toast.action ? (
        <button
          type="button"
          onClick={() => {
            toast.action?.onClick();
            onDismiss();
          }}
          className="text-[13px] font-bold leading-[16.9px] underline underline-offset-2"
        >
          {toast.action.label}
        </button>
      ) : null}
    </div>,
    document.body,
  );
}

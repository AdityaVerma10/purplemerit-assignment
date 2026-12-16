"use client";

import { VideoCamera, X } from "@phosphor-icons/react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { DashButton } from "./DashButton";

type Kind = "soon" | "live";

/**
 * "Any page" call alerts (C51 / C51b). They sit top-right over whatever page the
 * creator is on. In the demo they are triggered with `?notify=soon|live`.
 */
export function CallNotifications() {
  return (
    <Suspense fallback={null}>
      <Notifier />
    </Suspense>
  );
}

function Notifier() {
  const params = useSearchParams();
  const router = useRouter();
  const requested = params.get("notify");
  const [dismissed, setDismissed] = useState<string | null>(null);
  const [snoozedUntil, setSnoozedUntil] = useState<number | null>(null);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!snoozedUntil) return;
    const t = setTimeout(() => setNow(Date.now()), Math.max(0, snoozedUntil - Date.now()));
    return () => clearTimeout(t);
  }, [snoozedUntil]);

  const kind: Kind | null = requested === "soon" || requested === "live" ? requested : null;
  const snoozed = snoozedUntil !== null && now < snoozedUntil;
  if (!kind || dismissed === kind || snoozed) return null;

  const close = () => setDismissed(kind);

  return (
    <div
      role="alertdialog"
      aria-labelledby="call-alert-title"
      aria-live="assertive"
      className="fixed right-4 top-4 z-[55] flex w-[360px] max-w-[calc(100vw-32px)] flex-col gap-3 rounded-2xl border border-line bg-white p-4 shadow-[0_12px_32px_rgba(0,0,0,0.18)] animate-pop-in sm:right-6 sm:top-6"
    >
      <div className="flex gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface text-[15px] font-semibold text-ink-800">
          K
        </span>
        <div className="flex flex-1 flex-col gap-[3px]">
          {kind === "soon" ? (
            <p className="text-[11px] font-semibold leading-[14.3px] tracking-[0.4px] text-ink-600">STARTS IN 10 MIN</p>
          ) : (
            <p className="flex items-center gap-1.5 text-[11px] font-semibold leading-[14.3px] tracking-[0.4px] text-[#be2828]">
              <span className="size-2 rounded-full bg-[#d94848]" /> LIVE NOW
            </p>
          )}
          <p id="call-alert-title" className="text-[15px] font-semibold leading-[19.5px] text-ink-900">
            {kind === "soon" ? "Your call with Kabir is coming up" : "Kabir is waiting — your call has started"}
          </p>
          <p className="text-xs leading-[15.6px] text-ink-600">Kabir Singh · Video · 30 min</p>
        </div>
        <button type="button" onClick={close} aria-label="Dismiss" className="h-fit rounded p-0.5 text-ink-400 hover:text-ink-900">
          <X size={13} weight="bold" />
        </button>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {kind === "soon" ? (
          <>
            <DashButton
              variant="outline"
              onClick={() => {
                setSnoozedUntil(Date.now() + 5 * 60_000);
                setNow(Date.now());
              }}
            >
              Remind me in 5 min
            </DashButton>
            <DashButton variant="dark" onClick={() => router.push("/bookings?call=soon")}>
              <VideoCamera size={14} aria-hidden /> Open lobby
            </DashButton>
          </>
        ) : (
          <>
            <DashButton variant="outline" onClick={close}>
              Dismiss
            </DashButton>
            <DashButton variant="danger" onClick={() => router.push("/bookings?call=live")}>
              <VideoCamera size={14} aria-hidden /> Join now
            </DashButton>
          </>
        )}
      </div>
    </div>
  );
}

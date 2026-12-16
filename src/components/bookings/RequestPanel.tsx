"use client";

import { Calendar, Clock, VideoCamera, Phone, Wallet, X } from "@phosphor-icons/react";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { DashButton } from "@/components/dashboard/DashButton";
import { kindLabel, rupees, type CallRequest } from "@/lib/bookings/data";

/** "C23 — View details · Fan request (Side panel)": 500px drawer from the right. */
export function RequestPanel({
  request: r,
  onClose,
  onAccept,
  onDecline,
}: {
  request: CallRequest;
  onClose: () => void;
  onAccept: () => void;
  onDecline: () => void;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const first = r.name.split(" ")[0];

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    panel.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, [onClose]);

  return createPortal(
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-ink-900/[0.22] animate-fade-in" onClick={onClose} aria-hidden />
      <div
        ref={panel}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="panel-title"
        className="absolute inset-y-0 right-0 flex w-full max-w-[500px] flex-col gap-5 rounded-l-2xl bg-white p-7 shadow-[-8px_0_32px_rgba(0,0,0,0.16)] outline-none animate-slide-in-right"
      >
        <div className="flex items-start gap-3.5">
          <span className="flex size-[52px] shrink-0 items-center justify-center rounded-full bg-surface text-xl font-semibold text-ink-800">
            {r.name[0]}
          </span>
          <div className="flex flex-1 flex-col gap-1">
            <h2 id="panel-title" className="text-[19px] font-semibold leading-[24.7px] text-ink-900">
              {r.name}
            </h2>
            <p className="text-[13px] leading-[16.9px] text-ink-600">
              {r.handle} · {r.since}
            </p>
            <div className="flex flex-wrap gap-1.5">
              <span className="rounded-full bg-surface px-2.5 py-1 text-[11px] font-medium leading-[14.3px] text-ink-800">{r.context}</span>
              <span className="flex items-center gap-1.5 rounded-full bg-warning-bg px-2.5 py-1 text-[11px] font-medium leading-[14.3px] text-warning-text">
                <Clock size={11} aria-hidden /> Respond in {r.respondIn}
              </span>
            </div>
          </div>
          <button type="button" onClick={onClose} aria-label="Close details" className="-m-1 rounded p-1 text-ink-600 hover:text-ink-900">
            <X size={16} />
          </button>
        </div>
        <hr className="border-line" />
        <dl className="flex flex-col gap-3.5">
          <Row icon={r.kind === "video" ? <VideoCamera size={15} /> : <Phone size={15} />} label="Call" value={`${kindLabel(r.kind)} call · ${r.minutes} min`} />
          <Row icon={<Calendar size={15} />} label="When" value={`${r.when} IST`} note={r.conflict?.replace(" · ", " — ")} />
          <Row
            icon={<Wallet size={15} />}
            label="Payment"
            value={`${rupees(r.price)} paid`}
            note={`Held safely until you accept. Refunded to ${first} automatically if you decline.`}
          />
        </dl>
        <div className="flex flex-col gap-1.5 rounded-xl bg-surface px-4 py-3.5">
          <p className="text-xs font-semibold leading-[15.6px] text-ink-600">Message from {first}</p>
          <p className="text-sm leading-[21px] text-ink-800">“{r.message}”</p>
        </div>
        <div className="flex-1" />
        <div className="flex justify-end gap-2.5 border-t border-line pt-4">
          <DashButton variant="danger-outline" size="md" onClick={onDecline}>
            Decline
          </DashButton>
          <DashButton variant="dark" size="md" onClick={onAccept}>
            Accept
          </DashButton>
        </div>
      </div>
    </div>,
    document.body,
  );
}

function Row({ icon, label, value, note }: { icon: React.ReactNode; label: string; value: string; note?: string }) {
  return (
    <div className="flex gap-3">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-surface text-ink-800" aria-hidden>
        {icon}
      </span>
      <div className="flex flex-col gap-0.5">
        <dt className="text-xs leading-[15.6px] text-ink-600">{label}</dt>
        <dd className="text-sm font-semibold leading-[18.2px] text-ink-900">{value}</dd>
        {note ? <dd className="text-xs leading-[17px] text-ink-400">{note}</dd> : null}
      </div>
    </div>
  );
}

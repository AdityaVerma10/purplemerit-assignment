"use client";

import { Check, Wallet, X } from "@phosphor-icons/react";
import { useId, useState } from "react";
import { DashButton } from "@/components/dashboard/DashButton";
import { Modal } from "@/components/ui/Modal";
import { cn } from "@/lib/cn";
import { kindLabel, rupees, type CallRequest } from "@/lib/bookings/data";

const REASONS = ["I’m not available then", "Not something I offer", "Fully booked this week", "Other"];
const MAX = 300;

/** "C36 — Calls: Decline · Fan (Modal)" */
export function DeclineModal({
  request: r,
  onClose,
  onConfirm,
}: {
  request: CallRequest;
  onClose: () => void;
  onConfirm: (p: { reason: string; message: string; sendLink: boolean }) => Promise<void>;
}) {
  const first = r.name.split(" ")[0];
  const ids = { msg: useId(), hint: useId() };
  const [reason, setReason] = useState(REASONS[0]);
  const [message, setMessage] = useState("");
  const [sendLink, setSendLink] = useState(true);
  const [busy, setBusy] = useState(false);

  return (
    <Modal onClose={onClose} labelledBy="decline-title" className="w-[calc(100%-32px)] max-w-[560px] items-stretch gap-[18px] rounded-[18px] p-6 shadow-[0_8px_24px_rgba(0,0,0,0.2)] sm:p-7">
      <div className="flex items-start gap-3">
        <div className="flex flex-1 flex-col gap-[3px]">
          <h2 id="decline-title" className="text-[19px] font-semibold leading-[24.7px] text-ink-900">
            Decline {first}’s request?
          </h2>
          <p className="text-[13px] leading-[16.9px] text-ink-600">
            {r.whenLong} · {kindLabel(r.kind)} · {r.minutes} min · {rupees(r.price)}
          </p>
        </div>
        <button type="button" onClick={onClose} aria-label="Close" className="mt-3 rounded p-0.5 text-ink-600 hover:text-ink-900">
          <X size={16} />
        </button>
      </div>

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 text-[13px] font-semibold leading-[16.9px] text-ink-800">Reason</legend>
        <div className="flex flex-wrap gap-2">
          {REASONS.map((x) => (
            <button
              key={x}
              type="button"
              aria-pressed={reason === x}
              onClick={() => setReason(x)}
              className={cn(
                "rounded-full px-3 text-[13px] font-medium leading-[16.9px] transition-colors",
                reason === x ? "h-[31px] bg-ink-900 text-white" : "h-[33px] border border-line bg-white text-ink-800 hover:bg-surface-paper",
              )}
            >
              {x}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-col gap-1.5">
        <label htmlFor={ids.msg} className="flex gap-1.5 text-[13px] leading-[16.9px]">
          <span className="font-semibold text-ink-800">Message for {first}</span>
          <span className="text-ink-400">(optional)</span>
        </label>
        <p id={ids.hint} className="text-xs leading-[17px] text-ink-600">
          {first} will see this. A short note on why helps.
        </p>
        <div className="flex h-[91px] flex-col rounded-[10px] border border-line px-3.5 pb-2.5 pt-3 focus-within:border-[1.5px] focus-within:border-ink-900">
          <textarea
            id={ids.msg}
            aria-describedby={ids.hint}
            autoFocus
            maxLength={MAX}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={`e.g. “So sorry ${first}, I’m travelling that day — would love to chat another time!”`}
            className="flex-1 resize-none bg-transparent text-sm leading-[21px] text-ink-900 outline-none placeholder:text-[#a09fa8]"
          />
          <span className="self-end text-[11px] leading-[14.3px] text-ink-400">
            {message.length} / {MAX}
          </span>
        </div>
      </div>

      <label className="flex cursor-pointer gap-2.5">
        <input type="checkbox" className="peer sr-only" checked={sendLink} onChange={(e) => setSendLink(e.target.checked)} />
        <span
          aria-hidden
          className={cn(
            "mt-px flex size-[18px] shrink-0 items-center justify-center rounded-[5px] peer-focus-visible:ring-2 peer-focus-visible:ring-ink-900/25",
            sendLink ? "bg-ink-900 text-white" : "border border-[#d8d5cf] bg-white",
          )}
        >
          {sendLink ? <Check size={12} weight="bold" /> : null}
        </span>
        <span className="flex flex-col gap-0.5">
          <span className="text-sm font-medium leading-[18.2px] text-ink-900">Send my booking link so {first} can pick another time</span>
          <span className="text-xs leading-[15.6px] text-ink-600">They’ll see your open times for the next 30 days.</span>
        </span>
      </label>

      <p className="flex items-center gap-2 rounded-[10px] bg-surface px-3 py-2.5 text-xs leading-[17px] text-ink-800">
        <Wallet size={14} className="shrink-0" aria-hidden />
        {first} gets her {rupees(r.price)} back automatically. The slot opens up for others.
      </p>

      <div className="flex justify-end gap-2.5">
        <DashButton variant="outline" size="md" onClick={onClose}>
          Cancel
        </DashButton>
        <DashButton
          variant="danger"
          size="md"
          disabled={busy}
          onClick={async () => {
            setBusy(true);
            try {
              await onConfirm({ reason, message, sendLink });
            } finally {
              setBusy(false);
            }
          }}
        >
          {busy ? "Declining…" : "Decline request"}
        </DashButton>
      </div>
    </Modal>
  );
}

/** Confirmation for the "Cancel all upcoming calls" button (C49). */
export function CancelAllModal({ count, onClose, onConfirm }: { count: number; onClose: () => void; onConfirm: () => void }) {
  return (
    <Modal onClose={onClose} labelledBy="cancel-all-title" className="w-[calc(100%-32px)] max-w-[440px] items-stretch gap-3.5 rounded-[18px] p-6 shadow-[0_8px_24px_rgba(0,0,0,0.2)]">
      <h2 id="cancel-all-title" className="text-lg font-semibold leading-[23.4px] text-ink-900">
        Cancel all {count} upcoming calls?
      </h2>
      <p className="text-sm leading-[21px] text-ink-600">
        Everyone is refunded in full and gets your booking link to pick another time. This can’t be undone.
      </p>
      <div className="grid grid-cols-2 gap-2.5">
        <DashButton variant="outline" size="md" onClick={onClose}>
          Keep calls
        </DashButton>
        <DashButton variant="danger" size="md" onClick={onConfirm}>
          Cancel all calls
        </DashButton>
      </div>
    </Modal>
  );
}

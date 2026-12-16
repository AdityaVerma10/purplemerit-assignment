"use client";

import { Phone, VideoCamera } from "@phosphor-icons/react";
import { useState } from "react";
import { DashButton } from "@/components/dashboard/DashButton";

/**
 * The Figma file only shows the Availability tab; this is a minimal Pricing tab
 * built from the same components so the tab switch (and its unsaved-changes modal) is real.
 */
export type Prices = { video30: number; voice15: number };
export const DEFAULT_PRICES: Prices = { video30: 1500, voice15: 800 };

export function PricingPanel({ prices, onSave }: { prices: Prices; onSave: (p: Prices) => void }) {
  const [draft, setDraft] = useState(prices);
  const dirty = JSON.stringify(draft) !== JSON.stringify(prices);
  const rows: Array<{ key: keyof Prices; label: string; sub: string; icon: React.ReactNode }> = [
    { key: "video30", label: "Video call", sub: "30 minutes", icon: <VideoCamera size={15} /> },
    { key: "voice15", label: "Voice call", sub: "15 minutes", icon: <Phone size={15} /> },
  ];
  return (
    <section role="tabpanel" aria-label="Pricing" className="flex max-w-[716px] flex-col gap-[18px] rounded-[14px] border border-line p-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-base font-semibold leading-[20.8px] text-ink-900">Call prices</h2>
        <p className="text-[13px] leading-[18px] text-ink-600">Fans pay upfront. You only get paid for calls you accept.</p>
      </div>
      {rows.map((r) => (
        <div key={r.key} className="flex items-center gap-3 border-t border-line pt-3.5">
          <span className="flex size-8 items-center justify-center rounded-lg bg-surface text-ink-800" aria-hidden>
            {r.icon}
          </span>
          <span className="flex flex-1 flex-col">
            <span className="text-sm font-semibold leading-[18.2px] text-ink-900">{r.label}</span>
            <span className="text-xs leading-[15.6px] text-ink-600">{r.sub}</span>
          </span>
          <label className="flex h-[35px] items-center gap-1 rounded-[10px] border border-line px-3 text-[13px] font-semibold text-ink-900 focus-within:border-ink-900">
            <span aria-hidden>₹</span>
            <input
              type="number"
              min={0}
              step={50}
              aria-label={`${r.label} price in rupees`}
              value={draft[r.key]}
              onChange={(e) => setDraft({ ...draft, [r.key]: Number(e.target.value) })}
              className="w-16 bg-transparent outline-none"
            />
          </label>
        </div>
      ))}
      <div className="flex justify-end">
        <DashButton variant="dark" size="md" disabled={!dirty} className="disabled:bg-[#eceae7] disabled:text-[#a09fa8]" onClick={() => onSave(draft)}>
          Save prices
        </DashButton>
      </div>
    </section>
  );
}

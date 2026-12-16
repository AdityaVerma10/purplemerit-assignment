"use client";

import { Calendar, CaretDown, CaretLeft, CaretRight, Warning, X } from "@phosphor-icons/react";
import { useState } from "react";
import { DashButton } from "@/components/dashboard/DashButton";
import { Modal } from "@/components/ui/Modal";
import { cn } from "@/lib/cn";

export type DayOff = { id: string; from: string; to: string; note: string }; // ISO dates (yyyy-mm-dd)
export type Rules = { breakBetween: string; notice: string; bookAhead: string };

export const RECOMMENDED_RULES: Rules = { breakBetween: "15 min", notice: "24 hours", bookAhead: "30 days ahead" };

/** "Today" in the design's world — October 12, 2026 (days before it are greyed out). */
const TODAY = new Date(2026, 9, 12);

/** Calls already booked that the "Add unavailable days" warning checks against. */
const BOOKED = [
  { date: "2026-10-21", who: "Ananya Rao", what: "Wed, Oct 21 · 6:00 PM · Voice" },
  { date: "2026-10-22", who: "Mamaearth", what: "Thu, Oct 22 · 2:00 PM · Video" },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const parse = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};

function rangeLabel(o: DayOff) {
  const a = parse(o.from);
  const b = parse(o.to);
  const days = a.getTime() === b.getTime() ? `${a.getDate()}` : `${a.getDate()}–${b.getDate()}`;
  return { month: MONTHS[a.getMonth()].toUpperCase(), days };
}

/* ------------------------------ Unavailable days ----------------------------- */

export function UnavailableDaysCard({ days, onChange }: { days: DayOff[]; onChange: (d: DayOff[]) => void }) {
  const [adding, setAdding] = useState(false);
  return (
    <section aria-labelledby="unavailable-days" className="flex flex-col gap-3 rounded-[14px] border border-line p-5">
      <h2 id="unavailable-days" className="text-[15px] font-semibold leading-[19.5px] text-ink-900">
        Unavailable days
      </h2>
      <p className="text-xs leading-[15.6px] text-ink-600">
        No one can book you on these days. If your AI agent is on, it still takes brand calls.
      </p>
      {days.map((d) => {
        const { month, days: label } = rangeLabel(d);
        return (
          <div key={d.id} className="flex items-center gap-3 rounded-[10px] bg-surface px-3 py-2.5">
            <span className="flex w-11 flex-col items-center">
              <span className="text-[10px] font-semibold leading-[13px] text-ink-400">{month}</span>
              <span className="text-[15px] font-semibold leading-[19.5px] text-ink-900">{label}</span>
            </span>
            <span className="flex flex-1 flex-col gap-0.5">
              <span className="text-[13px] font-semibold leading-[16.9px] text-ink-900">{d.note || "Unavailable"}</span>
              <span className="text-xs leading-[15.6px] text-ink-600">Unavailable all day</span>
            </span>
            <button
              type="button"
              aria-label={`Remove ${d.note || "unavailable days"}`}
              onClick={() => onChange(days.filter((x) => x.id !== d.id))}
              className="rounded p-1 text-ink-400 hover:text-ink-900"
            >
              <X size={12} />
            </button>
          </div>
        );
      })}
      <DashButton variant="outline" className="w-full" onClick={() => setAdding(true)}>
        Add unavailable days
      </DashButton>
      {adding ? (
        <AddDaysModal
          existing={days}
          onClose={() => setAdding(false)}
          onAdd={(d) => {
            onChange([...days, d].sort((a, b) => a.from.localeCompare(b.from)));
            setAdding(false);
          }}
        />
      ) : null}
    </section>
  );
}

function AddDaysModal({ existing, onClose, onAdd }: { existing: DayOff[]; onClose: () => void; onAdd: (d: DayOff) => void }) {
  const [month, setMonth] = useState(new Date(TODAY.getFullYear(), TODAY.getMonth(), 1));
  const [start, setStart] = useState<string | null>(null);
  const [end, setEnd] = useState<string | null>(null);
  const [note, setNote] = useState("");

  const isOff = (s: string) => existing.some((o) => s >= o.from && s <= o.to);
  const isPast = (d: Date) => d < TODAY;

  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const lead = (first.getDay() + 6) % 7; // Monday-first grid
  const count = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const cells: Array<Date | null> = [...Array(lead).fill(null), ...Array.from({ length: count }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1))];
  while (cells.length % 7) cells.push(null);

  function pick(s: string) {
    if (!start || end || s < start) {
      setStart(s);
      setEnd(null);
      return;
    }
    // Don't let a range swallow days that are already unavailable.
    const crosses = existing.some((o) => o.from > start && o.from <= s);
    if (crosses) {
      setStart(s);
      setEnd(null);
    } else setEnd(s);
  }

  const from = start;
  const to = end ?? start;
  const fmt = (s: string) => {
    const d = parse(s);
    return `${d.toLocaleDateString("en-US", { weekday: "short" })}, ${MONTHS[d.getMonth()]} ${d.getDate()}`;
  };
  const length = from && to ? Math.round((parse(to).getTime() - parse(from).getTime()) / 86_400_000) + 1 : 0;
  const affected = from && to ? BOOKED.filter((b) => b.date >= from && b.date <= to) : [];
  const offNote = existing[0];

  return (
    <Modal
      onClose={onClose}
      labelledBy="add-days-title"
      className="top-[60px] max-h-[calc(100dvh-80px)] w-[calc(100%-32px)] max-w-[560px] items-stretch gap-[18px] overflow-y-auto rounded-[18px] p-6 shadow-[0_8px_24px_rgba(0,0,0,0.2)] sm:p-7"
    >
      <div className="flex items-start gap-3">
        <div className="flex flex-1 flex-col gap-1">
          <h2 id="add-days-title" className="text-xl font-semibold leading-[26px] text-ink-900">
            Add unavailable days
          </h2>
          <p className="text-[13px] leading-[16.9px] text-ink-600">Pick the days you’re not available. No one can book you on these days.</p>
        </div>
        <button type="button" onClick={onClose} aria-label="Close" className="rounded p-0.5 text-ink-600 hover:text-ink-900">
          <X size={16} />
        </button>
      </div>

      <div className="flex flex-col gap-1.5 rounded-xl border border-[#e6e3de] p-4">
        <div className="flex h-[18px] items-center">
          <button type="button" aria-label="Previous month" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))} className="text-ink-600 hover:text-ink-900">
            <CaretLeft size={14} />
          </button>
          <p className="flex-1 text-center text-sm font-semibold leading-[18.2px] text-ink-900" aria-live="polite">
            {month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
          </p>
          <button type="button" aria-label="Next month" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))} className="text-ink-600 hover:text-ink-900">
            <CaretRight size={14} />
          </button>
        </div>
        <div className="grid grid-cols-7" role="grid" aria-label="Choose dates">
          {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
            <span key={d} className="flex h-6 items-center justify-center text-[11px] font-medium leading-[14.3px] text-ink-400" role="columnheader">
              {d}
            </span>
          ))}
          {cells.map((d, i) => {
            if (!d) return <span key={i} className="mt-1.5 h-9" />;
            const s = iso(d);
            const disabled = isPast(d) || isOff(s);
            const inRange = from && to && s >= from && s <= to;
            const isStart = s === from;
            const isEnd = s === to;
            return (
              <button
                key={i}
                type="button"
                disabled={disabled}
                onClick={() => pick(s)}
                aria-pressed={Boolean(inRange)}
                aria-label={d.toDateString()}
                className={cn(
                  "mt-1.5 flex h-9 items-center justify-center text-[13px] leading-[16.9px] transition-colors",
                  disabled && (isPast(d) ? "text-[#bebdc4]" : "text-ink-400"),
                  !disabled && !inRange && "rounded-lg text-ink-900 hover:bg-surface",
                  inRange && (isStart || isEnd ? "bg-ink-900 font-semibold text-white" : "bg-line font-semibold text-ink-900"),
                  isStart && "rounded-l-lg",
                  isEnd && "rounded-r-lg",
                )}
              >
                {d.getDate()}
              </button>
            );
          })}
        </div>
        {offNote ? (
          <p className="mt-1.5 text-[11px] leading-[14.3px] text-ink-400">
            {MONTHS[parse(offNote.from).getMonth()]} {rangeLabel(offNote).days} is already unavailable ({offNote.note || "Unavailable"})
          </p>
        ) : null}
      </div>

      {from && to ? (
        <p className="flex items-center gap-2 rounded-[10px] bg-[#f3f2f0] px-3 py-2.5 text-[13px] font-semibold leading-[16.9px] text-ink-900">
          <Calendar size={14} aria-hidden />
          {from === to ? fmt(from) : `${fmt(from)} – ${fmt(to)}`} · {length} {length === 1 ? "day" : "days"} unavailable
        </p>
      ) : null}

      <div className="flex flex-col gap-1.5">
        <label htmlFor="dayoff-note" className="text-xs font-semibold leading-[15.6px] text-ink-800">
          Note for yourself (optional)
        </label>
        <input
          id="dayoff-note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="e.g. Goa shoot"
          className="h-10 rounded-[10px] border border-[#e6e3de] px-3 text-sm leading-[18.2px] text-ink-900 outline-none placeholder:text-ink-400 focus:border-ink-900"
        />
      </div>

      {affected.length ? (
        <div className="flex flex-col gap-2.5 rounded-xl bg-warning-bg px-4 py-3.5" role="status">
          <p className="flex items-center gap-2 text-[13px] font-semibold leading-[16.9px] text-warning-text">
            <Warning size={14} className="text-ink-800" aria-hidden />
            {affected.length} booked {affected.length === 1 ? "call falls" : "calls fall"} on these days
          </p>
          {affected.map((a) => (
            <p key={a.date} className="flex gap-2">
              <span className="text-[13px] font-semibold leading-[16.9px] text-ink-900">{a.who}</span>
              <span className="text-xs leading-[15.6px] text-ink-600">{a.what}</span>
            </p>
          ))}
          <p className="text-[13px] leading-[19px] text-warning-text">
            These calls stay booked. If you can’t make one, cancel it from Upcoming — they’ll get your booking link to
            pick another time.
          </p>
        </div>
      ) : null}

      <div className="flex justify-end gap-2.5">
        <DashButton variant="outline" size="md" onClick={onClose} className="border-[#e6e3de]">
          Cancel
        </DashButton>
        <DashButton
          variant="dark"
          size="md"
          disabled={!from || !to}
          className="disabled:opacity-40"
          onClick={() => from && to && onAdd({ id: `off_${from}`, from, to, note: note.trim() })}
        >
          Add unavailable days
        </DashButton>
      </div>
    </Modal>
  );
}

/* -------------------------------- Booking rules ------------------------------- */

const RULE_OPTIONS: Record<keyof Rules, string[]> = {
  breakBetween: ["No break", "5 min", "10 min", "15 min", "30 min"],
  notice: ["2 hours", "6 hours", "12 hours", "24 hours", "48 hours"],
  bookAhead: ["7 days ahead", "14 days ahead", "30 days ahead", "60 days ahead", "90 days ahead"],
};

export function BookingRulesCard({ rules, onChange }: { rules: Rules; onChange: (r: Rules) => void }) {
  const rows: Array<[keyof Rules, string]> = [
    ["breakBetween", "Break between calls"],
    ["notice", "Notice before a booking"],
    ["bookAhead", "Book up to"],
  ];
  const isDefault = JSON.stringify(rules) === JSON.stringify(RECOMMENDED_RULES);
  return (
    <section aria-labelledby="booking-rules" className="flex flex-col gap-3.5 rounded-[14px] border border-line p-5">
      <h2 id="booking-rules" className="text-[15px] font-semibold leading-[19.5px] text-ink-900">
        Booking rules
      </h2>
      <p className="text-xs leading-[15.6px] text-ink-600">Recommended settings — most creators keep these.</p>
      {rows.map(([key, label]) => (
        <div key={key} className="flex h-[31px] items-center justify-between gap-2.5">
          <label htmlFor={`rule-${key}`} className="text-[13px] font-medium leading-[16.9px] text-ink-800">
            {label}
          </label>
          <span className="relative">
            <select
              id={`rule-${key}`}
              value={rules[key]}
              onChange={(e) => onChange({ ...rules, [key]: e.target.value })}
              className="h-[31px] cursor-pointer appearance-none rounded-lg bg-surface pl-2.5 pr-[27px] text-[13px] font-medium leading-[16.9px] text-ink-900 outline-none focus-visible:ring-2 focus-visible:ring-ink-900/20"
            >
              {RULE_OPTIONS[key].map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
            <CaretDown size={11} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-800" aria-hidden />
          </span>
        </div>
      ))}
      <button
        type="button"
        disabled={isDefault}
        onClick={() => onChange(RECOMMENDED_RULES)}
        className="w-fit text-xs font-semibold leading-[15.6px] text-ink-800 hover:underline disabled:cursor-default disabled:no-underline"
      >
        Reset to recommended
      </button>
    </section>
  );
}

export function BarterCard() {
  return (
    <section aria-labelledby="barter" className="flex flex-col gap-2.5 rounded-[14px] border border-line p-5">
      <h2 id="barter" className="text-[15px] font-semibold leading-[19.5px] text-ink-900">
        Barter collaborations
      </h2>
      <p className="text-xs leading-[15.6px] text-ink-600">
        Whether brands can offer you a product-exchange deal instead of a paid one — based on your Instagram follower
        count.
      </p>
      <p className="flex items-center gap-2 text-[13px] font-semibold leading-[16.9px] text-ink-900">
        <span className="size-2 shrink-0 rounded-full bg-ink-900" aria-hidden /> Available to you — under 10,000 Instagram followers
      </p>
      <p className="text-xs leading-[15.6px] text-ink-600">
        AI never takes a barter call, even if your AI agent is on. You’ll handle those yourself.
      </p>
    </section>
  );
}

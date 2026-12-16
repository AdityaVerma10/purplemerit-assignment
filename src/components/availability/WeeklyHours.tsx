"use client";

import { CaretDown, Check, Shield, X } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import {
  DAYS,
  TIME_OPTIONS,
  formatSlot,
  formatTime,
  inUse,
  overlaps,
  sameSlots,
  sortSlots,
  type DayKey,
  type Slot,
  type Weekly,
} from "@/lib/bookings/time";

type Editing = { day: DayKey; index: number | null; start: number; end: number } | null;

export function WeeklyHours({ weekly, onChange }: { weekly: Weekly; onChange: (next: Weekly) => void }) {
  const [editing, setEditing] = useState<Editing>(null);
  const [copyFrom, setCopyFrom] = useState<DayKey | null>(null);

  function update(day: DayKey, slots: Slot[], enabled = true) {
    onChange({ ...weekly, [day]: { enabled, slots: sortSlots(slots) } });
  }

  function startAdding(day: DayKey) {
    const slots = weekly[day].slots;
    const lastEnd = slots.length ? slots[slots.length - 1][1] : 9 * 60;
    const start = Math.min(lastEnd + 60, 22 * 60);
    setCopyFrom(null);
    setEditing({ day, index: null, start, end: Math.min(start + 120, 23 * 60 + 30) });
  }

  return (
    <section aria-labelledby="weekly-hours" className="flex flex-col gap-[18px] rounded-[14px] border border-line p-6">
      <div className="flex flex-col gap-1">
        <h2 id="weekly-hours" className="text-base font-semibold leading-[20.8px] text-ink-900">
          Weekly hours
        </h2>
        <p className="text-[13px] leading-[18px] text-ink-600">
          Set when you’re free. Fans and brands book from these hours — you approve every request. Brand calls follow
          your AI agent’s hours while it’s on.
        </p>
      </div>

      <ul>
        {DAYS.map(({ key, label }, i) => {
          const day = weekly[key];
          const isEditing = editing?.day === key;
          return (
            <li key={key} className={cn("relative flex flex-wrap items-center gap-x-4 gap-y-2 py-3 sm:flex-nowrap", i > 0 && "border-t border-line")}>
              <Checkbox
                checked={day.enabled}
                label={`${label} available`}
                onChange={(on) => update(key, on && !day.slots.length ? [[600, 1080]] : day.slots, on)}
              />
              <span className={cn("flex-1 text-sm leading-[18.2px] sm:w-[100px] sm:flex-none sm:shrink-0", day.enabled ? "font-semibold text-ink-900" : "font-medium text-ink-400")}>
                {label}
              </span>
              <div className="order-last flex min-w-0 basis-full flex-wrap items-center gap-2 pl-9 sm:order-none sm:flex-1 sm:basis-auto sm:pl-0">
                {day.enabled ? (
                  <>
                    {day.slots.map((slot, idx) =>
                      isEditing && editing.index === idx ? null : (
                        <span key={idx} className="group relative">
                          <button
                            type="button"
                            onClick={() => {
                              setCopyFrom(null);
                              setEditing({ day: key, index: idx, start: slot[0], end: slot[1] });
                            }}
                            className="h-[33px] whitespace-nowrap rounded-lg border border-[#d8d5cf] bg-white px-3 text-[13px] font-medium leading-[16.9px] text-ink-900 transition-colors hover:border-ink-400"
                          >
                            {formatSlot(slot)}
                          </button>
                          <button
                            type="button"
                            aria-label={`Remove ${formatSlot(slot)} on ${label}`}
                            onClick={() => update(key, day.slots.filter((_, j) => j !== idx), day.slots.length > 1)}
                            className="absolute -right-1.5 -top-1.5 hidden size-4 items-center justify-center rounded-full bg-ink-900 text-white group-focus-within:flex group-hover:flex"
                          >
                            <X size={9} weight="bold" />
                          </button>
                        </span>
                      ),
                    )}
                    {isEditing ? (
                      <SlotEditor
                        value={editing}
                        others={day.slots.filter((_, j) => j !== editing.index)}
                        onChange={(v) => setEditing({ ...editing, ...v })}
                        onCancel={() => setEditing(null)}
                        onConfirm={() => {
                          const next: Slot = [editing.start, editing.end];
                          const rest = day.slots.filter((_, j) => j !== editing.index);
                          update(key, [...rest, next]);
                          setEditing(null);
                        }}
                      />
                    ) : (
                      <button
                        type="button"
                        aria-label={`Add hours on ${label}`}
                        onClick={() => startAdding(key)}
                        className="flex size-[30px] items-center justify-center rounded-lg border border-line text-base font-medium text-ink-800 transition-colors hover:bg-surface"
                      >
                        +
                      </button>
                    )}
                  </>
                ) : (
                  <span className="text-[13px] leading-[16.9px] text-ink-400">Unavailable</span>
                )}
              </div>
              <button
                type="button"
                onClick={() => {
                  setEditing(null);
                  setCopyFrom(copyFrom === key ? null : key);
                }}
                aria-expanded={copyFrom === key}
                disabled={!day.enabled || !day.slots.length}
                className={cn(
                  "shrink-0 text-xs font-medium leading-[15.6px] transition-colors disabled:cursor-not-allowed",
                  copyFrom === key ? "font-semibold text-ink-900" : "text-ink-400 hover:text-ink-900",
                )}
              >
                Copy
              </button>
              {copyFrom === key ? (
                <CopyPopover
                  from={key}
                  weekly={weekly}
                  onClose={() => setCopyFrom(null)}
                  onApply={(targets) => {
                    const next = { ...weekly };
                    for (const t of targets) next[t] = { enabled: true, slots: [...day.slots] };
                    onChange(next);
                    setCopyFrom(null);
                  }}
                />
              ) : null}
            </li>
          );
        })}
      </ul>

      <p className="flex gap-2.5 rounded-[10px] bg-surface px-3.5 py-3 text-xs leading-[18px] text-ink-800">
        <Shield size={14} className="mt-0.5 shrink-0" aria-hidden />
        Changes to your hours only apply to new bookings — calls already booked won’t change. Every request needs your
        approval, and unanswered requests expire after 48h or 2h before the call.
      </p>
    </section>
  );
}

function Checkbox({ checked, label, onChange }: { checked: boolean; label: string; onChange: (v: boolean) => void }) {
  return (
    <label className="flex shrink-0 cursor-pointer">
      <input type="checkbox" className="peer sr-only" checked={checked} aria-label={label} onChange={(e) => onChange(e.target.checked)} />
      <span
        aria-hidden
        className={cn(
          "flex size-5 items-center justify-center rounded-[5px] transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-ink-900/25",
          checked ? "bg-ink-900 text-white" : "border-[1.5px] border-[#d8d5cf] bg-white",
        )}
      >
        {checked ? <Check size={13} weight="bold" /> : null}
      </span>
    </label>
  );
}

/* ------------------------------ Inline editor ------------------------------ */

function SlotEditor({
  value,
  others,
  onChange,
  onCancel,
  onConfirm,
}: {
  value: { start: number; end: number };
  others: Slot[];
  onChange: (v: { start?: number; end?: number }) => void;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  const [open, setOpen] = useState<"start" | "end" | null>("start");
  const invalid = value.end <= value.start || others.some((s) => overlaps(s, [value.start, value.end]));

  return (
    <div
      className="flex basis-full items-center gap-1.5 self-start rounded-[10px] bg-[#f3f2f0] p-1.5 sm:basis-auto"
      onKeyDown={(e) => {
        if (e.key === "Escape") onCancel();
        if (e.key === "Enter" && !invalid && !open) onConfirm();
      }}
    >
      <TimeSelect
        label="Start time"
        value={value.start}
        open={open === "start"}
        onOpenChange={(o) => setOpen(o ? "start" : null)}
        disabledTimes={others}
        onPick={(m) => {
          onChange({ start: m, end: value.end <= m ? m + 60 : value.end });
          setOpen(null);
        }}
      />
      <span className="text-[13px] text-ink-600">–</span>
      <TimeSelect
        label="End time"
        value={value.end}
        open={open === "end"}
        onOpenChange={(o) => setOpen(o ? "end" : null)}
        disabledTimes={others}
        minimum={value.start + 30}
        onPick={(m) => {
          onChange({ end: m });
          setOpen(null);
        }}
      />
      <button
        type="button"
        aria-label="Save hours"
        disabled={invalid}
        onClick={onConfirm}
        className="flex size-7 items-center justify-center rounded-lg bg-ink-900 text-white disabled:opacity-40"
      >
        <Check size={14} weight="bold" />
      </button>
      <button
        type="button"
        aria-label="Cancel"
        onClick={onCancel}
        className="flex size-7 items-center justify-center rounded-lg border border-[#e6e3de] text-ink-600 hover:bg-white"
      >
        <X size={11} />
      </button>
    </div>
  );
}

function TimeSelect({
  label,
  value,
  open,
  onOpenChange,
  onPick,
  disabledTimes,
  minimum = 0,
}: {
  label: string;
  value: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onPick: (m: number) => void;
  disabledTimes: Slot[];
  minimum?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!open) return;
    // Put the option one row above the selected one at the top, as in the design.
    const list = listRef.current;
    const selected = list?.querySelector<HTMLElement>("[aria-selected='true']");
    if (list && selected) list.scrollTop = selected.offsetTop - 6 - 2 * 33;
    const onDown = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && onOpenChange(false);
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open, onOpenChange]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label={`${label}: ${formatTime(value)}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => onOpenChange(!open)}
        className={cn(
          "flex h-[34px] w-[92px] items-center justify-between rounded-lg bg-white px-2.5 text-[13px] font-medium leading-[16.9px] text-ink-900",
          open ? "border-[1.5px] border-ink-900" : "h-[33px] border border-[#e6e3de]",
        )}
      >
        {formatTime(value)} <CaretDown size={11} className="text-ink-800" aria-hidden />
      </button>
      {open ? (
        <div className="absolute left-0 top-[79px] z-30 w-[190px] rounded-[10px] border border-[#e6e3de] bg-white px-1.5 pb-2.5 pt-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.14)] animate-pop-in">
          <ul ref={listRef} role="listbox" aria-label={label} className="flex max-h-[196px] flex-col gap-0.5 overflow-y-auto">
            {TIME_OPTIONS.filter((m) => m >= minimum).map((m) => {
              const taken = inUse(m, disabledTimes);
              const selected = m === value;
              return (
                <li key={m}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={selected}
                    disabled={taken}
                    onClick={() => onPick(m)}
                    className={cn(
                      "flex h-[31px] w-full items-center justify-between rounded-md px-2.5 text-left text-[13px] leading-[16.9px]",
                      taken ? "cursor-not-allowed text-[#bebdc4]" : "text-ink-900 hover:bg-[#f3f2f0]",
                      selected && "bg-[#f3f2f0] font-semibold",
                    )}
                  >
                    {formatTime(m)}
                    {taken ? <span className="text-[10px] font-medium leading-[13px]">In use</span> : null}
                    {selected ? <Check size={12} aria-hidden /> : null}
                  </button>
                </li>
              );
            })}
          </ul>
          <hr className="mt-0.5 border-[#e6e3de]" />
          <p className="mt-0.5 text-[11px] leading-[14.3px] text-ink-400">Times already in your hours are greyed out.</p>
        </div>
      ) : null}
    </div>
  );
}

/* ------------------------------- Copy popover ------------------------------ */

function CopyPopover({
  from,
  weekly,
  onClose,
  onApply,
}: {
  from: DayKey;
  weekly: Weekly;
  onClose: () => void;
  onApply: (targets: DayKey[]) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const source = weekly[from].slots;
  const others = DAYS.filter((d) => d.key !== from);
  const same = others.filter((d) => weekly[d.key].enabled && sameSlots(weekly[d.key].slots, source));
  const differing = others.filter((d) => weekly[d.key].enabled && !sameSlots(weekly[d.key].slots, source));
  const weekdays = differing.filter((d) => !["sat", "sun"].includes(d.key));
  const [picked, setPicked] = useState<DayKey[]>(() => (weekdays.length ? weekdays : differing).map((d) => d.key));

  useEffect(() => {
    const onDown = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && onClose();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const fromLabel = DAYS.find((d) => d.key === from)!.label;
  const target = picked.length === 1 ? DAYS.find((d) => d.key === picked[0])!.label : `${picked.length} days`;
  const sameList = same.map((d) => d.short);
  const sameText =
    sameList.length > 1 ? `${sameList.slice(0, -1).join(", ")} and ${sameList[sameList.length - 1]}` : sameList[0];

  return (
    <div
      ref={ref}
      role="dialog"
      aria-label={`Copy ${fromLabel}’s hours`}
      className="absolute right-0 top-[84px] z-30 flex w-[280px] flex-col gap-2.5 rounded-xl border border-[#e6e3de] bg-white p-4 shadow-[0_8px_24px_rgba(0,0,0,0.16)] animate-pop-in"
    >
      <p className="text-sm font-semibold leading-[18.2px] text-ink-900">Copy {fromLabel}’s hours to</p>
      <p className="text-xs leading-[15.6px] text-ink-600">{source.map(formatSlot).join(", ")}</p>
      {same.length ? (
        <p className="rounded-lg bg-[#f3f2f0] px-2.5 py-2 text-xs leading-4 text-ink-800">
          {sameText} already {same.length > 1 ? "have" : "has"} these hours — nothing to copy there.
        </p>
      ) : null}
      <ul className="flex flex-col gap-2.5">
        {others.map((d) => {
          const isSame = same.includes(d);
          const off = !weekly[d.key].enabled;
          const checked = isSame || picked.includes(d.key);
          return (
            <li key={d.key}>
              <label className={cn("flex h-[26px] items-center gap-2.5", isSame ? "cursor-not-allowed" : "cursor-pointer")}>
                <input
                  type="checkbox"
                  className="peer sr-only"
                  checked={checked}
                  disabled={isSame}
                  onChange={(e) => setPicked(e.target.checked ? [...picked, d.key] : picked.filter((k) => k !== d.key))}
                />
                <span
                  aria-hidden
                  className={cn(
                    "flex size-[18px] shrink-0 items-center justify-center rounded-[5px] peer-focus-visible:ring-2 peer-focus-visible:ring-ink-900/25",
                    isSame ? "border border-[#d8d5cf] bg-[#f3f2f0] text-[#bebdc4]" : checked ? "bg-ink-900 text-white" : "border border-[#d8d5cf] bg-white",
                  )}
                >
                  {checked ? <Check size={12} weight="bold" /> : null}
                </span>
                <span className={cn("flex-1 text-[13px] font-medium leading-[16.9px]", isSame ? "text-ink-400" : "text-ink-800")}>{d.label}</span>
                {isSame ? <span className="text-[11px] font-medium leading-[14.3px] text-ink-400">Same hours</span> : null}
                {off ? <span className="text-[11px] font-medium leading-[14.3px] text-ink-400">Turns it on</span> : null}
              </label>
            </li>
          );
        })}
      </ul>
      <p className="text-[11px] leading-[14.3px] text-ink-400">Replaces the hours on the days you pick.</p>
      <div className="flex justify-end gap-2">
        <button type="button" onClick={onClose} className="h-[35px] rounded-[10px] border border-[#e6e3de] px-3.5 text-[13px] font-semibold text-ink-900 hover:bg-surface-paper">
          Cancel
        </button>
        <button
          type="button"
          disabled={!picked.length}
          onClick={() => onApply(picked)}
          className="h-[33px] rounded-[10px] bg-ink-900 px-3.5 text-[13px] font-semibold text-white disabled:opacity-40"
        >
          Copy to {target}
        </button>
      </div>
    </div>
  );
}

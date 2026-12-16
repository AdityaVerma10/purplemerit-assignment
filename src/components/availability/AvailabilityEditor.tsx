"use client";

import { ArrowLeft, ArrowUpRight, Calendar, CaretDown, CurrencyCircleDollar, Globe } from "@phosphor-icons/react";
import { useCallback, useState } from "react";
import { DashButton } from "@/components/dashboard/DashButton";
import { GuardedLink, useBlockNavigation } from "@/components/dashboard/NavigationGuard";
import { Modal } from "@/components/ui/Modal";
import { Toast, useToast } from "@/components/ui/Toast";
import { api } from "@/lib/client/api";
import { cn } from "@/lib/cn";
import { useSessionState } from "@/lib/client/session-store";
import { useHydrated } from "@/lib/client/use-hydrated";
import { useBookingsSetup } from "@/lib/bookings/store";
import { DEFAULT_WEEKLY, type Weekly } from "@/lib/bookings/time";
import { PricingPanel, type Prices, DEFAULT_PRICES } from "./PricingPanel";
import { BarterCard, BookingRulesCard, RECOMMENDED_RULES, UnavailableDaysCard, type DayOff, type Rules } from "./SideCards";
import { WeeklyHours } from "./WeeklyHours";

type Saved = { weekly: Weekly; days: DayOff[]; rules: Rules; timezone: string };

const INITIAL: Saved = {
  weekly: DEFAULT_WEEKLY,
  days: [{ id: "off_travel", from: "2026-10-15", to: "2026-10-18", note: "Travelling" }],
  rules: RECOMMENDED_RULES,
  timezone: "Asia/Kolkata (IST)",
};

const TIMEZONES = ["Asia/Kolkata (IST)", "Asia/Dubai (GST)", "Europe/London (GMT)", "America/New_York (ET)", "America/Los_Angeles (PT)"];

type Pending = { kind: "leave"; proceed: () => void } | { kind: "tab" } | null;

/** The draft is seeded from sessionStorage, so only mount the editor once that is readable. */
export function AvailabilityEditor() {
  return useHydrated() ? <Editor /> : <main className="min-h-dvh" aria-busy="true" />;
}

function Editor() {
  const [saved, setSaved] = useSessionState<Saved>("bookings.availability", INITIAL);
  const [, setSetup] = useBookingsSetup();
  const [draft, setDraft] = useState<Saved>(saved);
  const [prices, setPrices] = useSessionState<Prices>("bookings.prices", DEFAULT_PRICES);
  const [tab, setTab] = useState<"availability" | "pricing">("availability");
  const [saving, setSaving] = useState(false);
  const [pending, setPending] = useState<Pending>(null);
  const { toast, show, hide } = useToast(4000);

  const dirty = JSON.stringify(draft) !== JSON.stringify(saved);

  const onBlocked = useCallback((proceed: () => void) => setPending({ kind: "leave", proceed }), []);
  useBlockNavigation(dirty, onBlocked);

  async function save(): Promise<boolean> {
    setSaving(true);
    try {
      await api("/api/bookings/availability", { method: "PUT", body: draft });
      setSaved(draft);
      setSetup(true);
      show("Availability saved · Your booked calls stay as they are");
      return true;
    } catch {
      show("Couldn’t save — check your connection and try again");
      return false;
    } finally {
      setSaving(false);
    }
  }

  function switchTab(next: "availability" | "pricing") {
    if (next === tab) return;
    if (tab === "availability" && dirty) setPending({ kind: "tab" });
    else setTab(next);
  }

  return (
    <main className="flex flex-col gap-6 px-4 pb-28 pt-6 sm:px-10 sm:pt-7">
      <GuardedLink href="/bookings" className="flex w-fit items-center gap-1.5 text-[13px] font-medium leading-[16.9px] text-ink-600 hover:text-ink-900">
        <ArrowLeft size={14} aria-hidden /> Bookings
      </GuardedLink>

      <header className="flex flex-wrap items-center gap-3">
        <div className="flex min-w-[260px] flex-1 flex-col gap-1.5">
          <h1 className="text-2xl font-semibold leading-[31.2px] text-ink-900">Availability &amp; pricing</h1>
          <p className="text-sm leading-[18.2px] text-ink-600">Set when people can book you, and what your calls cost.</p>
        </div>
        <span className="relative">
          <Globe size={14} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-800" aria-hidden />
          <select
            aria-label="Time zone"
            value={draft.timezone}
            onChange={(e) => setDraft({ ...draft, timezone: e.target.value })}
            className="h-[39px] w-[180px] cursor-pointer appearance-none rounded-[10px] border border-line bg-white pl-9 pr-8 text-[13px] font-medium leading-[16.9px] text-ink-800 outline-none hover:bg-surface-paper focus-visible:ring-2 focus-visible:ring-ink-900/20"
          >
            {TIMEZONES.map((z) => (
              <option key={z}>{z}</option>
            ))}
          </select>
          <CaretDown size={12} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-800" aria-hidden />
        </span>
        <button
          type="button"
          onClick={save}
          disabled={!dirty || saving}
          aria-live="polite"
          className={cn(
            "h-10 rounded-[10px] px-[18px] text-sm font-semibold leading-[18.2px] transition-colors",
            saving ? "cursor-wait bg-ink-800 text-white" : dirty ? "bg-ink-900 text-white hover:bg-[#2a2930]" : "cursor-not-allowed bg-[#eceae7] text-[#a09fa8]",
          )}
        >
          {saving ? "Saving…" : "Save availability"}
        </button>
      </header>

      <div role="tablist" aria-label="Settings" className="flex w-fit gap-1 rounded-xl border border-line bg-white p-1">
        <Tab active={tab === "availability"} onClick={() => switchTab("availability")} icon={<Calendar size={15} aria-hidden />}>
          Availability
        </Tab>
        <Tab active={tab === "pricing"} onClick={() => switchTab("pricing")} icon={<CurrencyCircleDollar size={15} aria-hidden />}>
          Pricing
        </Tab>
      </div>

      {tab === "availability" ? (
        <div className="flex flex-col gap-6 xl:flex-row" role="tabpanel" aria-label="Availability">
          <div className="min-w-0 xl:w-[716px]">
            <WeeklyHours weekly={draft.weekly} onChange={(weekly) => setDraft({ ...draft, weekly })} />
          </div>
          <div className="flex flex-col gap-4 xl:w-[360px]">
            <UnavailableDaysCard days={draft.days} onChange={(days) => setDraft({ ...draft, days })} />
            <BookingRulesCard rules={draft.rules} onChange={(rules) => setDraft({ ...draft, rules })} />
            <BarterCard />
          </div>
        </div>
      ) : (
        <PricingPanel
          prices={prices}
          onSave={(p) => {
            setPrices(p);
            show("Prices saved · New bookings use these prices");
          }}
        />
      )}

      <FloatingBookingLink />

      {pending ? (
        <Modal
          onClose={() => setPending(null)}
          labelledBy="unsaved-title"
          className="w-[calc(100%-32px)] max-w-[440px] items-stretch gap-3.5 rounded-[18px] p-6 shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
        >
          <h2 id="unsaved-title" className="text-lg font-semibold leading-[23.4px] text-ink-900">
            Save changes to availability?
          </h2>
          <p className="text-sm leading-[21px] text-ink-600">
            {pending.kind === "leave"
              ? "You changed your weekly hours. If you leave now, these changes won’t be saved."
              : "You changed your weekly hours. Save them before you switch to Pricing, or they’ll be lost."}
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            <DashButton
              variant="outline"
              size="md"
              onClick={() => {
                const p = pending;
                setDraft(saved);
                setPending(null);
                if (p.kind === "leave") p.proceed();
                else setTab("pricing");
              }}
            >
              Discard
            </DashButton>
            <DashButton
              variant="dark"
              size="md"
              disabled={saving}
              onClick={async () => {
                const p = pending;
                const ok = await save();
                setPending(null);
                if (!ok) return;
                if (p.kind === "leave") p.proceed();
                else setTab("pricing");
              }}
            >
              {saving ? "Saving…" : pending.kind === "leave" ? "Save and leave" : "Save availability"}
            </DashButton>
          </div>
          <button type="button" onClick={() => setPending(null)} className="text-center text-[13px] font-semibold leading-[16.9px] text-ink-800 hover:underline">
            {pending.kind === "leave" ? "Keep editing" : "Stay on Availability"}
          </button>
        </Modal>
      ) : null}
      <Toast toast={toast} onDismiss={hide} />
    </main>
  );
}

function Tab({ active, onClick, icon, children }: { active: boolean; onClick: () => void; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cn(
        "flex h-9 items-center gap-2 rounded-[9px] px-[18px] text-sm leading-[18.2px] transition-colors",
        active ? "bg-ink-900 font-semibold text-white" : "font-medium text-ink-600 hover:text-ink-900",
      )}
    >
      {icon}
      {children}
    </button>
  );
}

function FloatingBookingLink() {
  const [copied, setCopied] = useState(false);
  const link = "creator.link/aisha";
  return (
    <div className="fixed bottom-6 right-4 z-20 flex items-center gap-2.5 rounded-full border border-line bg-white py-2 pl-4 pr-2 shadow-[0_8px_24px_rgba(0,0,0,0.14)] sm:right-8">
      <Globe size={16} className="text-ink-800" aria-hidden />
      <span className="flex flex-col">
        <span className="text-[11px] font-medium leading-[14.3px] text-ink-600">Your booking page</span>
        <span className="text-[13px] font-semibold leading-[16.9px] text-ink-900">{link}</span>
      </span>
      <button
        type="button"
        onClick={async () => {
          await navigator.clipboard?.writeText(`https://${link}`).catch(() => undefined);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        }}
        className="h-[35px] min-w-[63px] rounded-full border border-line px-3.5 text-[13px] font-semibold text-ink-900 hover:bg-surface-paper"
        aria-live="polite"
      >
        {copied ? "Copied" : "Copy"}
      </button>
      <a
        href={`https://${link}`}
        target="_blank"
        rel="noreferrer"
        className="flex h-[33px] items-center gap-2 rounded-full bg-ink-900 px-3.5 text-[13px] font-semibold text-white hover:bg-[#2a2930]"
      >
        <ArrowUpRight size={14} aria-hidden /> Open
      </a>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "All screens",
  description: "Index of every screen and state from the Figma file, with how to reach it.",
  robots: { index: false },
};

type Entry = { href: string; label: string; how?: string };

const AUTH: Entry[] = [
  { href: "/", label: "Landing page (lo-fi)" },
  { href: "/login", label: "3a — Sign in or sign up (email)", how: "Type “aanya.kapoor” and continue for the invalid-email error" },
  { href: "/login/phone", label: "3a — Sign in via phone", how: "Any valid 10-digit Indian number" },
  { href: "/login/password", label: "3b — Existing account → password", how: "Continue with aanya@example.com · password Creator@123 · anything else shows the error" },
  { href: "/signup", label: "3c — New account → create password", how: "Continue with any other email · “weak123” shows the weak-password error" },
  { href: "/verify", label: "3e — OTP verification", how: "Code 123456 · any other code shows the error" },
  { href: "/forgot-password", label: "3b-recovery-1 — Reset password" },
  { href: "/forgot-password/sent", label: "3b-recovery-2 — Check your inbox" },
  { href: "/onboarding/profile", label: "3f — Complete your profile", how: "Continue without a photo → required error · >5 MB file → too-large error · username “aanya” → taken + suggestions · a corrupt image → upload failed" },
  { href: "/onboarding/website", label: "3g — Your website (preview + customise)", how: "Pick a colour / font to restyle the preview" },
];

const BOOKINGS: Entry[] = [
  { href: "/bookings?view=intro", label: "C0 — Bookings first-time intro" },
  { href: "/bookings?view=calls", label: "C1 — Calls landing", how: "View details → C23 side panel · Decline → C36 modal → C32 refund toast with Undo · ⋯ → C49 menu" },
  { href: "/bookings?call=soon", label: "C48 — Join window open (10 min before)" },
  { href: "/bookings?call=live", label: "C50 — Call has started (Join now)" },
  { href: "/bookings/availability", label: "C5 — Availability", how: "+ → C25 time picker · Copy → C26 / C26b · Add unavailable days → C27 · change anything then Save → C40 / C40b · change then leave or click Pricing → C41 / C42" },
  { href: "/home?notify=soon", label: "C51 — Upcoming call notification (any page)" },
  { href: "/home?notify=live", label: "C51b — Call started notification (any page)" },
];

export default function DemoIndex() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-10 px-6 py-14">
      <header className="flex flex-col gap-2">
        <h1 className="text-[28px] font-semibold leading-9 text-ink-900">All screens</h1>
        <p className="text-sm leading-6 text-ink-600">
          Every frame from the Figma file is a real, reachable state. Links below jump straight to each one; the notes
          say how to trigger the variants in the flow.
        </p>
      </header>
      <List title="01 — Creator registration & login" items={AUTH} />
      <List title="Bookings" items={BOOKINGS} />
    </main>
  );
}

function List({ title, items }: { title: string; items: Entry[] }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-xs font-semibold tracking-[1.2px] text-ink-600 uppercase">{title}</h2>
      <ul className="divide-y divide-line overflow-hidden rounded-[14px] border border-line">
        {items.map((e) => (
          <li key={e.href}>
            <Link href={e.href} className="flex flex-col gap-1 px-5 py-4 transition-colors hover:bg-surface">
              <span className="text-sm font-semibold text-ink-900">{e.label}</span>
              <span className="font-mono text-xs text-ink-500">{e.href}</span>
              {e.how ? <span className="text-[13px] leading-5 text-ink-600">{e.how}</span> : null}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

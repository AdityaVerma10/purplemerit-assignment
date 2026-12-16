import { ArrowUpRight, Calendar, Handshake } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

/** "C0 (alt) — Bookings: First-time intro (Hero + Get started)" */
export function BookingsIntro() {
  return (
    <main className="flex flex-col gap-5 px-4 pb-12 pt-6 sm:px-10 sm:pt-10 lg:pl-[46px]">
      <header className="flex flex-col gap-1">
        <h1 className="text-[28px] font-semibold leading-[36.4px] text-ink-900">Bookings</h1>
        <p className="text-sm leading-[18.2px] text-ink-600">Get booked for 1:1 calls by fans and brands.</p>
      </header>

      <section
        aria-labelledby="intro-title"
        className="relative flex items-center gap-10 overflow-hidden rounded-3xl bg-ink-900 px-6 py-10 sm:px-14 sm:py-[52px] lg:h-[404px]"
      >
        <div className="relative z-10 flex max-w-[582px] flex-col gap-[18px]">
          <p className="text-xs font-semibold leading-[15.6px] tracking-[2px] text-[#aaa8b4]">BOOKINGS · 1:1 CALLS</p>
          <h2 id="intro-title" className="text-[30px] font-semibold leading-[1.21] text-white sm:text-[38px] sm:leading-[46px]">
            Get paid for your time,
            <br />
            and let brands come to you
          </h2>
          <p className="max-w-[520px] text-base leading-[25px] text-ink-200">
            Fans book paid video or voice calls with you. Brands book calls to talk collabs. You set the hours and
            prices — and approve every request.
          </p>
          <div>
            <Link
              href="/bookings/availability"
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-white px-[22px] text-[15px] font-semibold leading-[19.5px] text-ink-900 transition-colors hover:bg-[#f3f2f0]"
            >
              Set up bookings <ArrowUpRight size={16} aria-hidden />
            </Link>
          </div>
          <p className="text-[13px] leading-[16.9px] text-[#9695a0]">
            Takes about 3 minutes. Nothing goes live until you share your link.
          </p>
        </div>
        <HeroVisual />
      </section>

      <section aria-labelledby="get-started" className="overflow-hidden rounded-[20px] border border-line">
        <div className="flex items-center gap-2.5 border-b border-line px-7 py-[18px]">
          <h2 id="get-started" className="text-xs font-semibold leading-[15.6px] tracking-[1.6px] text-ink-600">
            GET STARTED · 2 STEPS + 2 s OPTIONAL
          </h2>
          <div className="ml-auto flex items-center gap-1" aria-hidden>
            <span className="h-1 w-7 rounded-sm bg-line" />
            <span className="h-1 w-7 rounded-sm bg-line" />
          </div>
          <p className="ml-2.5 text-xs font-medium leading-[15.6px] text-ink-600">0 of 2 done</p>
        </div>
        <div className="grid md:grid-cols-2">
          <Step number={1} title="Set your hours & prices">
            <p className="text-sm leading-[21px] text-ink-600">
              Pick when people can book you and what each call costs — all on one page.
            </p>
            <Link
              href="/bookings/availability"
              className="mt-3.5 inline-flex h-[33px] w-fit items-center gap-2 rounded-[10px] bg-ink-900 px-3.5 text-[13px] font-semibold leading-[16.9px] text-white transition-colors hover:bg-[#2a2930]"
            >
              <Calendar size={14} aria-hidden /> Set hours &amp; prices
            </Link>
          </Step>
          <Step number={2} title="Let AI take brand calls" optional className="border-t border-line md:border-l md:border-t-0">
            <p className="text-sm leading-[21px] text-ink-600">
              Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary.
            </p>
          </Step>
        </div>
      </section>
    </main>
  );
}

function Step({
  number,
  title,
  optional,
  className,
  children,
}: {
  number: number;
  title: string;
  optional?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`flex flex-col gap-2.5 px-7 pb-7 pt-6 ${className ?? ""}`}>
      <span className="flex size-[30px] items-center justify-center rounded-lg bg-surface text-[13px] font-semibold text-ink-800">
        {number}
      </span>
      <h3 className="flex items-center gap-2 text-[17px] font-semibold leading-[22.1px] text-ink-900">
        {title}
        {optional ? (
          <span className="rounded-full bg-surface px-2.5 py-1 text-[11px] font-medium leading-[14.3px] text-ink-800">Optional</span>
        ) : null}
      </h3>
      {children}
    </div>
  );
}

function HeroVisual() {
  return (
    <div className="relative ml-auto hidden h-[300px] w-[360px] shrink-0 lg:block" aria-hidden>
      <span className="absolute left-[20px] top-[-60px] size-[420px] rounded-full border-[1.5px] border-white/[0.07]" />
      <span className="absolute left-[80px] top-0 size-[300px] rounded-full border-[1.5px] border-white/[0.09]" />
      <span className="absolute left-[140px] top-[60px] size-[180px] rounded-full border-[1.5px] border-white/[0.12]" />
      <div className="absolute left-[36px] top-[72px] flex w-[265px] rotate-[2.5deg] flex-col gap-2.5 rounded-[14px] bg-white p-4 shadow-[0_8px_24px_rgba(0,0,0,0.25)]">
        <div className="flex items-center gap-2">
          <span className="flex size-[25px] items-center justify-center rounded-xl bg-surface text-[9px] font-semibold text-ink-800">
            P
          </span>
          <div className="flex-1">
            <p className="text-[13px] font-semibold leading-[16.9px] text-ink-900">Priya Sharma</p>
            <p className="text-[11px] leading-[14.3px] text-ink-600">Video · 30 min · Thu 4:00 PM</p>
          </div>
          <p className="text-[13px] font-semibold text-ink-900">₹1,500</p>
        </div>
        <div className="flex gap-1.5">
          <span className="flex h-[35px] flex-1 items-center justify-center rounded-[10px] border border-line text-[13px] font-semibold text-ink-900">
            Decline
          </span>
          <span className="flex h-[33px] flex-1 items-center justify-center self-end rounded-[10px] bg-ink-900 text-[13px] font-semibold text-white">
            Accept
          </span>
        </div>
      </div>
      <span className="absolute left-[150px] top-[210px] flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1.5 text-[11px] font-semibold leading-[14.3px] text-ink-900 shadow-[0_8px_24px_rgba(0,0,0,0.2)]">
        <Handshake size={12} /> Nike wants a collab call
      </span>
    </div>
  );
}

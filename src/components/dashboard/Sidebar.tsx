"use client";

import {
  BookOpen,
  Calendar,
  CaretDown,
  CaretRight,
  CaretUp,
  ChartBar,
  ChatCircleDots,
  Handshake,
  House,
  Images,
  Lightning,
  List,
  Wallet,
  X,
} from "@phosphor-icons/react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { GuardedLink } from "./NavigationGuard";

type Item = { label: string; href: string; icon: React.ElementType; badge?: number };

const SECTIONS: Array<{ title: string; items: Item[] }> = [
  {
    title: "OVERVIEW",
    items: [
      { label: "Home", href: "/home", icon: House },
      { label: "Bookings", href: "/bookings", icon: Calendar },
      { label: "Messages", href: "#messages", icon: ChatCircleDots },
      { label: "Analytics", href: "#analytics", icon: ChartBar },
    ],
  },
  {
    title: "MAIN",
    items: [
      { label: "Brands & Work", href: "#brands", icon: Handshake, badge: 3 },
      { label: "DM Automation", href: "#dm", icon: Lightning },
      { label: "Scheduling Posts", href: "#posts", icon: Images },
    ],
  },
  {
    title: "MORE",
    items: [
      { label: "Wallet & Earnings", href: "#wallet", icon: Wallet },
      { label: "Learn & Earn", href: "#learn", icon: BookOpen },
    ],
  },
];

export function Sidebar() {
  const [open, setOpen] = useState(false);
  return (
    <>
      {/* Mobile top bar */}
      <div className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-line bg-surface px-4 lg:hidden">
        <Brand />
        <button
          type="button"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
          className="rounded-lg p-2 text-ink-800 hover:bg-white"
        >
          <List size={22} />
        </button>
      </div>
      {open ? (
        <div className="fixed inset-0 z-40 bg-ink-900/30 animate-fade-in lg:hidden" onClick={() => setOpen(false)} aria-hidden />
      ) : null}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[266px] flex-col gap-5 overflow-y-auto border border-black/20 bg-surface px-5 py-6 transition-transform duration-200",
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
        aria-label="Main navigation"
      >
        <div className="flex items-center justify-between">
          <Brand />
          <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="p-1 lg:hidden">
            <X size={18} />
          </button>
        </div>
        <SidebarNav onNavigate={() => setOpen(false)} />
        <div className="flex-1" />
        <Account />
      </aside>
    </>
  );
}

function Brand() {
  return (
    <span className="flex items-center gap-2">
      <span className="size-6 rounded-md bg-ink-900" aria-hidden />
      <span className="text-base font-semibold leading-6 text-ink-800">Creators.app</span>
    </span>
  );
}

function SidebarNav({ onNavigate }: { onNavigate: () => void }) {
  const pathname = usePathname();
  return (
    <nav className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <p className="pb-1.5 pt-1 text-xs leading-4 text-ink-500">YOUR WEBSITE</p>
        <a
          href="/onboarding/website"
          className="relative flex h-14 items-center gap-2.5 rounded-xl border border-line bg-white pl-3 pr-2 transition-colors hover:border-ink-300"
        >
          <span className="flex size-8 items-center justify-center rounded-full bg-[#2b2b2b] font-manrope text-xs font-semibold tracking-[0.12px] text-white">
            AK
          </span>
          <span className="font-manrope text-[13px] font-medium leading-[17.8px] text-ink-800">creators.app/aanya</span>
          <CaretRight size={16} className="ml-auto text-ink-800" />
        </a>
      </div>
      {SECTIONS.map((section) => (
        <div key={section.title} className="flex flex-col gap-0.5">
          <p className="px-2.5 pb-1.5 pt-1 text-xs leading-4 text-ink-500">{section.title}</p>
          {section.items.map((item) => {
            const isPlaceholder = item.href.startsWith("#");
            const active = !isPlaceholder && pathname.startsWith(item.href);
            const Icon = item.icon;
            const content = (
              <>
                <span className="flex items-center gap-2.5">
                  <Icon size={16} className="text-ink-600" aria-hidden />
                  <span className="text-base leading-6 text-ink-800">{item.label}</span>
                </span>
                {item.badge ? (
                  <span className="flex size-[18px] items-center justify-center rounded-full bg-danger-soft text-xs leading-4 text-white">
                    {item.badge}
                  </span>
                ) : null}
              </>
            );
            const cls = cn(
              "flex items-center justify-between rounded-lg px-2.5 py-[9px] transition-colors",
              active ? "h-11 border border-line bg-white" : "h-[42px] hover:bg-white/70",
            );
            return isPlaceholder ? (
              <span key={item.label} className={cn(cls, "cursor-default")} aria-disabled title="Not part of this assignment">
                {content}
              </span>
            ) : (
              <GuardedLink key={item.label} href={item.href} className={cls} aria-current={active ? "page" : undefined} onClick={onNavigate}>
                {content}
              </GuardedLink>
            );
          })}
        </div>
      ))}
    </nav>
  );
}

function Account() {
  return (
    <div className="flex h-[63px] items-center justify-between gap-3 rounded-xl border border-line bg-white px-2.5">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#2b2b2b] font-manrope text-xs font-semibold tracking-[0.12px] text-white">
        KD
      </span>
      <span className="min-w-0 flex-1 font-manrope">
        <span className="block text-sm font-semibold leading-6 text-ink-800">Karina Dang</span>
        <span className="block overflow-hidden whitespace-nowrap text-[11px] leading-4 text-ink-500">karinadang.design@gmail.com</span>
      </span>
      <span className="flex flex-col text-ink-800" aria-hidden>
        <CaretUp size={16} />
        <CaretDown size={16} />
      </span>
    </div>
  );
}

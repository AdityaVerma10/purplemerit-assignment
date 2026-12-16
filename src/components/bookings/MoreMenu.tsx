"use client";

import { CalendarBlank, ChatCircleDots, XCircle } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";

/** "⋯" menu on an upcoming call row (C49). */
export function MoreMenu({ name, onCancel }: { name: string; onCancel: () => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const first = name.split(" ")[0];

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label={`More actions for ${name}`}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex size-[34px] items-center justify-center rounded-lg text-base font-bold text-ink-800 hover:bg-surface"
      >
        ⋯
      </button>
      {open ? (
        <div role="menu" className="absolute right-0 top-10 z-20 w-56 rounded-[10px] border border-[#e6e3de] bg-white p-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.14)] animate-pop-in">
          <MenuItem icon={<CalendarBlank size={15} />} onClick={() => setOpen(false)}>
            Reschedule
          </MenuItem>
          <MenuItem icon={<ChatCircleDots size={15} />} onClick={() => setOpen(false)}>
            Message {first}
          </MenuItem>
          <hr className="my-1 border-[#e6e3de]" />
          <MenuItem
            danger
            icon={<XCircle size={15} />}
            onClick={() => {
              setOpen(false);
              onCancel();
            }}
          >
            Cancel call &amp; refund
          </MenuItem>
        </div>
      ) : null}
    </div>
  );
}

function MenuItem({
  icon,
  children,
  danger,
  onClick,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
  danger?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      role="menuitem"
      onClick={onClick}
      className={`flex w-full items-center gap-2 rounded-md px-2.5 py-[7px] text-left text-[13px] font-medium leading-[16.9px] hover:bg-[#f3f2f0] ${danger ? "text-[#d94848]" : "text-ink-900"}`}
    >
      <span aria-hidden>{icon}</span>
      {children}
    </button>
  );
}

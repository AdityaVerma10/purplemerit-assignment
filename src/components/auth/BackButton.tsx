"use client";

import { ArrowLeft } from "@phosphor-icons/react";
import { useRouter } from "next/navigation";

export function BackButton({ href, label = "Go back" }: { href?: string; label?: string }) {
  const router = useRouter();
  return (
    <div className="flex h-4">
      <button
        type="button"
        aria-label={label}
        onClick={() => (href ? router.push(href) : router.back())}
        className="-m-2 rounded-md p-2 text-ink-600 outline-none transition-colors hover:text-ink-900 focus-visible:ring-2 focus-visible:ring-ink-900/20"
      >
        <ArrowLeft size={16} aria-hidden />
      </button>
    </div>
  );
}

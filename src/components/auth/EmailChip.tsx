import Link from "next/link";

/** Read-only email pill with an "Edit" link back to the first step. */
export function EmailChip({ email, editHref = "/login" }: { email: string; editHref?: string }) {
  return (
    <div className="flex h-14 items-center justify-between gap-3 rounded-lg bg-surface-warm px-4">
      <span className="truncate text-base leading-6 text-ink-800">{email || "—"}</span>
      <Link
        href={editHref}
        className="shrink-0 text-base font-semibold leading-6 text-ink-900 underline-offset-4 hover:underline"
      >
        Edit
      </Link>
    </div>
  );
}

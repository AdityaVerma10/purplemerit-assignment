import type { Metadata } from "next";

export const metadata: Metadata = { title: "Home" };

/** Placeholder dashboard home from the C51 frames — only the shell is in scope. */
export default function HomePage() {
  return (
    <main className="flex flex-col gap-6 px-4 pb-8 pt-6 sm:px-10 sm:pt-8">
      <h1 className="text-2xl font-semibold leading-[31.2px] text-ink-900">Good afternoon, Aanya</h1>
      <p className="text-sm leading-[18.2px] text-ink-600">Here’s what’s happening with your page today.</p>
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4" aria-hidden>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex h-[110px] flex-col gap-2.5 rounded-[14px] border border-line bg-white p-5">
            <span className="h-2.5 w-[90px] rounded-[5px] bg-[#d8d5cf]" />
            <span className="h-[22px] w-[60px] rounded-md bg-line" />
          </div>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2" aria-hidden>
        {[0, 1].map((i) => (
          <div key={i} className="flex h-[380px] flex-col gap-3 rounded-[14px] border border-line bg-white p-5">
            <span className="h-2.5 w-[320px] max-w-full rounded-[5px] bg-[#d8d5cf]" />
            {[220, 320, 220, 320, 220].map((w, j) => (
              <span key={j} className="h-2.5 max-w-full rounded-[5px] bg-line" style={{ width: w }} />
            ))}
          </div>
        ))}
      </div>
    </main>
  );
}

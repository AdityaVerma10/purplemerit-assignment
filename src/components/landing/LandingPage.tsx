import Link from "next/link";
import { cn } from "@/lib/cn";

/**
 * "Landing Page — Lo-Fi (Dummy)" frame. It is intentionally a wireframe:
 * Inter, greys, placeholder blocks. It also sits (blurred) behind every auth card.
 */
export function LandingPage({ inert = false }: { inert?: boolean }) {
  const TabLink = inert ? "span" : Link;
  return (
    <div className="min-h-dvh bg-[#fafafa] font-inter" inert={inert || undefined} aria-hidden={inert || undefined}>
      <header className="flex h-[65px] items-center justify-between bg-[#f5f5f5] px-4 sm:px-6">
        <div className="h-6 w-[110px] bg-[#bfbfbf]" aria-label="Logo placeholder" role="img" />
        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 bg-white text-sm leading-[16.9px] text-[#737373] md:flex"
        >
          <span>Nav 1</span>
          <span>Nav 2</span>
          <span>Nav 3</span>
          <span>Nav 4</span>
        </nav>
        <div className="flex items-center justify-end gap-6 text-sm leading-[16.9px] lg:w-[467px]">
          <TabLink href="/login" className="text-[#000100] hover:underline">
            Sign In
          </TabLink>
          <TabLink
            href="/login"
            className="flex h-[33px] items-center rounded bg-[#1e1e1e] px-4 text-white hover:bg-black"
          >
            Join as a Creator
          </TabLink>
        </div>
      </header>

      <main className="flex flex-col items-center gap-5 px-6 pb-24 pt-24">
        <p className="text-xs uppercase leading-[14.5px] tracking-[1.2px] text-[#8c8c8c]">Placeholder eyebrow text</p>
        <h1 className="max-w-[760px] text-center text-[34px] font-bold leading-[1.21] text-[#333] sm:text-5xl sm:leading-[58.1px]">
          Lo-Fi Dummy Headline Goes Here
        </h1>
        <p className="max-w-[560px] text-center text-lg leading-[21.8px] text-[#737373]">
          Placeholder supporting copy for the dummy landing page. This text stands in for real messaging until content
          is finalized.
        </p>
        <div className="flex gap-3">
          <TabLink
            href="/login"
            className="flex h-[41px] items-center rounded bg-[#4d4d4d] px-6 text-sm leading-[16.9px] text-white hover:bg-[#3a3a3a]"
          >
            Get Started
          </TabLink>
          <span
            className={cn(
              "flex h-[43px] items-center rounded border border-[#b3b3b3] px-6 text-sm leading-[16.9px] text-[#4d4d4d]",
            )}
          >
            Learn More
          </span>
        </div>
        <div className="flex aspect-[1000/460] w-full max-w-[1000px] items-center justify-center bg-[#d9d9d9] text-sm text-[#8c8c8c]">
          IMAGE PLACEHOLDER
        </div>
      </main>
    </div>
  );
}

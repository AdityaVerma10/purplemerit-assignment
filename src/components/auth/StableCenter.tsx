"use client";

import { useLayoutEffect, useRef, useState } from "react";

/**
 * Centres its child vertically on first paint, then keeps the child's top edge
 * fixed so inline errors grow the card downward instead of making it jump —
 * matching the error frames in the design.
 */
export function StableCenter({
  children,
  alignAsHeight,
}: {
  children: React.ReactNode;
  /** Centre as if the card were this tall, so cards in one flow share the same top edge. */
  alignAsHeight?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState<number | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const base = alignAsHeight ?? el.getBoundingClientRect().height;
    const place = () => setTop(Math.max(40, Math.round((window.innerHeight - base) / 2)));
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [alignAsHeight]);

  return (
    <div
      className="relative z-10 flex min-h-dvh justify-center px-4 pb-10"
      style={top === null ? { alignItems: "center" } : { alignItems: "flex-start", paddingTop: top }}
    >
      <div ref={ref} className="flex w-full justify-center">
        {children}
      </div>
    </div>
  );
}

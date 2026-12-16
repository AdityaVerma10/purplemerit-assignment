"use client";

import { useSearchParams } from "next/navigation";
import { CallsDashboard } from "@/components/bookings/CallsDashboard";
import { BookingsIntro } from "@/components/bookings/IntroHero";
import type { CallPhase } from "@/lib/bookings/data";
import { useBookingsSetup } from "@/lib/bookings/store";

/**
 * First visit → intro hero. Once availability has been saved (or `?view=calls`
 * is passed from the demo index) the same URL shows the calls dashboard.
 */
export function BookingsHome() {
  const params = useSearchParams();
  const [setup] = useBookingsSetup();
  const view = params.get("view");
  const call = params.get("call");
  const phase: CallPhase = call === "soon" || call === "live" ? call : "later";

  const showCalls = view === "calls" || (view !== "intro" && (setup || call !== null));
  return showCalls ? <CallsDashboard phase={phase} /> : <BookingsIntro />;
}

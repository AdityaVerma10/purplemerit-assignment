"use client";

import { useSessionState } from "@/lib/client/session-store";

/** Has the creator saved availability at least once? Drives intro vs. dashboard on /bookings. */
export function useBookingsSetup() {
  return useSessionState<boolean>("bookings.setup", false);
}

export function useDeclined() {
  return useSessionState<string[]>("bookings.declined", []);
}

export function useAccepted() {
  return useSessionState<string[]>("bookings.accepted", []);
}

"use client";

import { useSessionState } from "./session-store";

/** What the multi-step auth flow remembers between screens. */
export function useAuthEmail() {
  return useSessionState<string>("auth.email", "");
}

export function useAuthPhone() {
  return useSessionState<string>("auth.phone", "");
}

export type Profile = { firstName: string; lastName: string; username: string; photo: string | null };

export function useProfile() {
  return useSessionState<Profile>("onboarding.profile", { firstName: "", lastName: "", username: "", photo: null });
}

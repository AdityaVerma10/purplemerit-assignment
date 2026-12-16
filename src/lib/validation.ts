/**
 * Validation rules shared by the client forms and the API route handlers,
 * so the UI and the server can never disagree about what is valid.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_RE.test(value.trim());
}

/** 8+ chars with at least one letter, one number and one symbol. */
export function isStrongPassword(value: string): boolean {
  return value.length >= 8 && /[A-Za-z]/.test(value) && /\d/.test(value) && /[^A-Za-z0-9]/.test(value);
}

/** Digits only, without the +91 prefix. */
export function phoneDigits(value: string): string {
  const digits = value.replace(/\D/g, "");
  return digits.startsWith("91") && digits.length > 10 ? digits.slice(2) : digits;
}

export function isValidIndianMobile(value: string): boolean {
  return /^[6-9]\d{9}$/.test(phoneDigits(value));
}

/** Formats as "+91 98765 43210" while the user types. */
export function formatIndianMobile(value: string): string {
  const d = phoneDigits(value).slice(0, 10);
  if (!d) return "";
  return `+91 ${d.slice(0, 5)}${d.length > 5 ? " " + d.slice(5) : ""}`;
}

export const USERNAME_RE = /^[a-z0-9._]{3,30}$/;

export function normaliseUsername(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9._]/g, "");
}

export const AVATAR_MAX_BYTES = 5 * 1024 * 1024;
export const AVATAR_TYPES = ["image/png", "image/jpeg"] as const;

export type AvatarProblem = "too-large" | "wrong-type" | null;

export function checkAvatarFile(file: { size: number; type: string }): AvatarProblem {
  if (!(AVATAR_TYPES as readonly string[]).includes(file.type)) return "wrong-type";
  if (file.size > AVATAR_MAX_BYTES) return "too-large";
  return null;
}

import "server-only";

/**
 * In-memory stand-in for a real database. Good enough for an assignment demo:
 * state lives for the lifetime of the server instance and resets on redeploy.
 * Every function is async so swapping in a real DB later is a drop-in change.
 */

export const DEMO = {
  /** Existing account — use it to see the "Enter your password" branch. */
  email: "aanya@example.com",
  password: "Creator@123",
  /** Any phone number works; this is the code that verifies it. */
  otp: "123456",
} as const;

type User = { email: string; password: string; username?: string };

const users = new Map<string, User>([[DEMO.email, { email: DEMO.email, password: DEMO.password }]]);
const takenUsernames = new Set(["aanya", "admin", "creator", "creators", "support"]);

export async function findUser(email: string): Promise<User | undefined> {
  return users.get(email.trim().toLowerCase());
}

export async function createUser(email: string, password: string): Promise<User> {
  const user = { email: email.trim().toLowerCase(), password };
  users.set(user.email, user);
  return user;
}

export async function isUsernameTaken(username: string): Promise<boolean> {
  return takenUsernames.has(username.toLowerCase());
}

export async function claimUsername(username: string): Promise<void> {
  takenUsernames.add(username.toLowerCase());
}

/** Suggestions in the same style as the design: first.last, first_l, itsfirst. */
export async function suggestUsernames(base: string, first: string, last: string): Promise<string[]> {
  const f = first.toLowerCase().replace(/[^a-z0-9]/g, "") || base;
  const l = last.toLowerCase().replace(/[^a-z0-9]/g, "");
  const candidates = [l ? `${f}.${l}` : `${f}.official`, l ? `${f}_${l[0]}` : `${f}_1`, `its${f}`, `${f}${new Date().getFullYear() % 100}`];
  const free: string[] = [];
  for (const c of candidates) if (!(await isUsernameTaken(c)) && !free.includes(c)) free.push(c);
  return free.slice(0, 3);
}

/* --------------------------------- Bookings -------------------------------- */

export type WeeklyHours = Record<string, { enabled: boolean; slots: Array<[string, string]> }>;

export type Availability = {
  timezone: string;
  weekly: WeeklyHours;
  unavailable: Array<{ id: string; from: string; to: string; note: string }>;
  rules: { breakBetween: string; notice: string; bookAhead: string };
};

let availability: Availability | null = null;

export async function getAvailability(): Promise<Availability | null> {
  return availability;
}

export async function saveAvailability(next: Availability): Promise<Availability> {
  availability = next;
  return availability;
}

const declined = new Set<string>();

export async function declineRequest(id: string): Promise<void> {
  declined.add(id);
}

export async function undoDecline(id: string): Promise<void> {
  declined.delete(id);
}

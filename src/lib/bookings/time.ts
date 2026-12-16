/** Times are minutes since midnight. Slots are half-open intervals [start, end). */
export type Slot = [number, number];
export type DayKey = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";
export type DayHours = { enabled: boolean; slots: Slot[] };
export type Weekly = Record<DayKey, DayHours>;

export const DAYS: Array<{ key: DayKey; label: string; short: string }> = [
  { key: "mon", label: "Monday", short: "Mon" },
  { key: "tue", label: "Tuesday", short: "Tue" },
  { key: "wed", label: "Wednesday", short: "Wed" },
  { key: "thu", label: "Thursday", short: "Thu" },
  { key: "fri", label: "Friday", short: "Fri" },
  { key: "sat", label: "Saturday", short: "Sat" },
  { key: "sun", label: "Sunday", short: "Sun" },
];

const h = (hours: number, mins = 0) => hours * 60 + mins;

/** The schedule shown in the "C5 — Availability" frame. */
export const DEFAULT_WEEKLY: Weekly = {
  mon: { enabled: true, slots: [[h(10), h(13)], [h(15), h(18)]] },
  tue: { enabled: true, slots: [[h(10), h(13)], [h(14), h(18)]] },
  wed: { enabled: true, slots: [[h(10), h(18)]] },
  thu: { enabled: true, slots: [[h(11), h(13)], [h(14), h(18)]] },
  fri: { enabled: true, slots: [[h(10), h(16)]] },
  sat: { enabled: true, slots: [[h(11), h(14)]] },
  sun: { enabled: false, slots: [] },
};

const period = (m: number) => (Math.floor(m / 60) % 24 < 12 ? "AM" : "PM");
const clock = (m: number) => {
  const hr = Math.floor(m / 60) % 24;
  const mm = m % 60;
  return `${hr % 12 === 0 ? 12 : hr % 12}:${String(mm).padStart(2, "0")}`;
};

/** "7:00 PM" */
export const formatTime = (m: number) => `${clock(m)} ${period(m)}`;

/** "10:00 AM – 1:00 PM" or, when both ends share AM/PM, "3:00 – 6:00 PM". */
export function formatSlot([start, end]: Slot): string {
  return period(start) === period(end)
    ? `${clock(start)} – ${clock(end)} ${period(end)}`
    : `${formatTime(start)} – ${formatTime(end)}`;
}

/** Half-hour options for the time pickers. */
export const TIME_OPTIONS = Array.from({ length: 48 }, (_, i) => i * 30);

export function overlaps(a: Slot, b: Slot) {
  return a[0] < b[1] && b[0] < a[1];
}

/** Is time `m` inside any of the slots (used to grey out "In use" options)? */
export function inUse(m: number, slots: Slot[]) {
  return slots.some(([s, e]) => m >= s && m <= e);
}

export const sameSlots = (a: Slot[], b: Slot[]) =>
  a.length === b.length && a.every((s, i) => s[0] === b[i][0] && s[1] === b[i][1]);

export const sortSlots = (slots: Slot[]) => [...slots].sort((x, y) => x[0] - y[0]);

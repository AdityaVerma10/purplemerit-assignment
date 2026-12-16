/**
 * Mock data for the bookings dashboard. In a real app this would come from
 * the API; the shapes are what the UI needs.
 */
export type CallKind = "video" | "voice";

export type CallRequest = {
  id: string;
  name: string;
  handle: string;
  context: string;
  since: string;
  avatar: string;
  kind: CallKind;
  minutes: number;
  price: number;
  when: string;
  whenLong: string;
  respondIn: string;
  conflict?: string;
  message: string;
};

export type UpcomingCall = {
  id: string;
  name: string;
  avatar: string;
  kind: CallKind;
  minutes: number;
  price: number;
  dayLabel: string;
  dayNumber: number;
  isToday?: boolean;
  time: string;
};

export const REQUESTS: CallRequest[] = [
  {
    id: "req_priya",
    name: "Priya Sharma",
    handle: "@priya.wellness",
    context: "First-time booking",
    since: "Fan since Aug 2026",
    avatar: "/images/avatar-21.webp",
    kind: "video",
    minutes: 30,
    price: 1500,
    when: "Thu, Oct 8 · 4:00 – 4:30 PM",
    whenLong: "Thu, Oct 8 · 4:00 PM",
    respondIn: "22h",
    conflict: "1 other request for this time · the first one you accept gets the slot",
    message: "Excited to chat about my wellness routine — first time booking! I’d love tips on building a morning habit.",
  },
  {
    id: "req_rohan",
    name: "Rohan Mehta",
    handle: "@rohan.lifts",
    context: "Booked 2 calls before",
    since: "Fan since Mar 2026",
    avatar: "/images/avatar-3.webp",
    kind: "voice",
    minutes: 15,
    price: 800,
    when: "Fri, Oct 9 · 11:00 – 11:15 AM",
    whenLong: "Fri, Oct 9 · 11:00 AM",
    respondIn: "40h",
    message: "Quick fitness Q&A, following up on your last reel.",
  },
];

export const UPCOMING: UpcomingCall[] = [
  {
    id: "call_kabir",
    name: "Kabir Singh",
    avatar: "/images/avatar-6.webp",
    kind: "video",
    minutes: 30,
    price: 1500,
    dayLabel: "TODAY",
    dayNumber: 5,
    isToday: true,
    time: "4:00 – 4:30 PM",
  },
  {
    id: "call_ananya",
    name: "Ananya Rao",
    avatar: "/images/avatar-10.webp",
    kind: "voice",
    minutes: 15,
    price: 800,
    dayLabel: "WED",
    dayNumber: 7,
    time: "6:00 – 6:15 PM",
  },
  {
    id: "call_meera",
    name: "Meera Iyer",
    avatar: "/images/avatar-20.webp",
    kind: "video",
    minutes: 30,
    price: 1500,
    dayLabel: "SAT",
    dayNumber: 10,
    time: "12:00 – 12:30 PM",
  },
];

export const STATS = [
  { label: "Total live streams", value: "1,000", delta: "+12" },
  { label: "Total video calls", value: "1,000", delta: "+12" },
  { label: "Total audio calls", value: "1,000", delta: "+12" },
  { label: "Total bookings", value: "1,000", delta: "+12" },
];

export const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export const kindLabel = (k: CallKind) => (k === "video" ? "Video" : "Voice");

/**
 * Phase of the next call. The demo can't wait hours for a real call, so the
 * phase can be forced with `?call=soon|live` (linked from /demo).
 */
export type CallPhase = "later" | "soon" | "live";

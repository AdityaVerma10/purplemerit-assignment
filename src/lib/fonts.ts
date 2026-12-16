import { DM_Sans, Figtree, Urbanist } from "next/font/google";

/** Only used by the website-preview font picker, so they are not preloaded. */
export const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree", preload: false, display: "swap" });
export const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", preload: false, display: "swap" });
export const urbanist = Urbanist({ subsets: ["latin"], variable: "--font-urbanist", preload: false, display: "swap" });

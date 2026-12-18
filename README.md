# Creators.app — Login & Bookings flows

Frontend assignment for **PurpleMerit**: a pixel-faithful build of the *Creator Registration & Login* and *Bookings* flows from the provided Figma file.

- **Live demo:** https://purplemerit-assignment-sable.vercel.app
- **All screens index:** https://purplemerit-assignment-sable.vercel.app/demo
- The `/demo` page links to all 45 frames/states with notes on how to trigger each variant.

## Tech stack

| | |
|---|---|
| Framework | **Next.js 16** (App Router, Turbopack, Cache Components) · React 19 · TypeScript |
| Styling | **Tailwind CSS v4** with design tokens in `src/app/globals.css` (`@theme`) |
| Fonts | `next/font` — Geist, Inter and Manrope (the three families used in the file); Figtree, DM Sans and Urbanist for the website font picker (lazy, not preloaded) |
| Icons | `@phosphor-icons/react` — the Figma file uses Phosphor Regular, so the paths are identical |
| Backend | Next.js Route Handlers (`src/app/api/**`) over an in-memory mock DB |

## How I matched the design

Rather than eyeballing screenshots, I pulled the file through the **Figma REST API**:

1. Dumped every frame's node tree (positions, auto-layout padding/gaps, radii, strokes, shadows, exact text styles) into per-screen spec files.
2. Exported each frame as PNG and the icons/images as SVG/raster assets.
3. Built each screen from the spec values, then **screenshotted the app at 1440px and diffed it pixel-by-pixel against the Figma export**, iterating until the remaining differences were text anti-aliasing. Most screens differ from the export on only ~0.4–2% of pixels.

Responsive: every screen was also checked at 375px and 768px with no horizontal overflow.

## Running locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

Optional: `NEXT_PUBLIC_SITE_URL` sets the canonical URL used by metadata, `robots.txt` and `sitemap.xml` (on Vercel it defaults to the production domain).

### Demo credentials

| Flow | Value |
|---|---|
| Existing account (→ "Enter your password") | `aanya@example.com` / `Creator@123` |
| New account (→ "Create a password") | any other valid email |
| OTP code | `123456` (any phone number) |
| Taken usernames | `aanya`, `admin`, `creator` |

## Flows & features

**Auth & onboarding**
- Email or mobile sign-in; the server decides "existing account → password" vs "new account → create password".
- Inline validation shared between client and API (`src/lib/validation.ts`): invalid email, weak password, wrong password, wrong OTP.
- 6-box OTP input with paste/autofill, arrow/backspace navigation and a live resend countdown.
- Forgot-password request → "check your inbox" with resend.
- Profile: photo upload with type/size checks, a drag-and-zoom **cropper** (canvas export), "upload failed" recovery, required-photo error, username-taken error with clickable suggestions.
- Website preview with a working colour/font picker that restyles the miniature site live.
- Flow state survives a refresh (sessionStorage via `useSyncExternalStore`).

**Bookings**
- First-time intro → calls dashboard once availability is saved.
- Request cards: Accept (with Undo), **View details** side panel, **Decline** modal (reason chips, message with counter, "send booking link") → refund toast with Undo.
- Upcoming calls with "⋯" menu (cancel & refund) and *Cancel all upcoming calls* confirmation.
- Next-call card in three phases: later → join window (10 min before) → live.
- "Any page" call notifications (upcoming / live) with *Remind me in 5 min*.
- Availability: per-day toggles, inline add/edit of time blocks with a time picker that greys out hours already in use, **copy hours to other days** (detects days that already match), unavailable-days **calendar range picker** that warns about booked calls in the range, booking-rule selects, time zone.
- Save → *Saving…* → success toast; **unsaved-changes guard** when leaving the page (sidebar/back link/tab close) or switching to the Pricing tab.

**Accessibility:** labelled inputs, `aria-invalid`/`aria-describedby` on errors, `role="alert"` messages, focus-trapped dialogs with Escape and focus restore, keyboard-operable menus, pickers and checkboxes, `prefers-reduced-motion` respected.

## Project structure

```
src/
  app/
    (auth)/          login, phone, password, signup, verify, forgot-password
    (onboarding)/    profile, website
    (dashboard)/     layout with sidebar + notifications; bookings, availability, home
    api/             route handlers (auth, profile, bookings)
    demo/            index of every screen/state
  components/        ui primitives, auth, onboarding, dashboard, bookings, availability
  lib/               validation, client store/API helpers, bookings data & time utils, mock DB
```

## Notes on design decisions

The Figma file has a few frames that disagree with each other; where that happened I picked one version and used it consistently:

- **Availability tabs.** Some frames (C5, C25, C26, C40) show the page as "Availability" with no tabs; others (C27, C41, C42) show "Availability & pricing" with Availability/Pricing tabs. C42's whole purpose is the tab switch and C5 is named "…Availability tab", so I kept the tabs. Pricing isn't designed, so it's a minimal panel built from the same components.
- **Calls page variants.** C23/C36/C32 each show a slightly different page behind the overlay (Brands/Fans toggle, extra summary cards). I kept the C1 layout behind every overlay so the page doesn't change shape between states.
- **Sidebar.** A few frames omit "DM Automation" / "Learn & Earn" or use a grey active state; I used the full C1 sidebar everywhere.
- **Error states keep the card's top edge fixed** (as in the error frames), so inline errors grow the card downward instead of making it jump.

The backend is a mock: the in-memory store resets on redeploy, no SMS or email is actually sent, and Google/Apple sign-in redirects straight to onboarding.

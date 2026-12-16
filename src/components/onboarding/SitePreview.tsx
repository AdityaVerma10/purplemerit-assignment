import {
  CaretDown,
  Image as ImageIcon,
  Lightning,
  Lock,
  PaperPlaneTilt,
  Play,
  PushPin,
  SealCheck,
  VideoCamera,
} from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * Miniature of the creator's public site ("1a — Creator Website Home") shown inside
 * a fake browser window. Measurements are the Figma values at the preview's ~0.55 scale.
 */
export function SitePreview({
  accent,
  fontFamily,
  url,
}: {
  accent: string;
  fontFamily: string;
  url: string;
}) {
  return (
    <div className="flex h-[763px] flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
      {/* Browser chrome */}
      <div className="flex h-11 shrink-0 items-center gap-2 bg-surface-warm pl-4" aria-hidden>
        <span className="size-2 rounded-full bg-[#d1d1d1]" />
        <span className="size-2 rounded-full bg-[#d1d1d1]" />
        <span className="size-2 rounded-full bg-[#d1d1d1]" />
        <span className="rounded-full bg-white px-3 py-[5px] font-inter text-xs leading-[14.5px] text-ink-500">{url}</span>
      </div>

      <div
        className="preview-scroll relative flex-1 overflow-y-auto overflow-x-hidden"
        style={{ fontFamily, ["--accent" as string]: accent }}
        tabIndex={0}
        aria-label="Website preview"
        role="region"
      >
        <SiteHeader />
        <div className="mx-auto flex w-[703px] max-w-full items-start gap-[12.5px] pb-6 pt-4">
          <ProfileColumn />
          <FeedColumn />
          <SideColumn />
        </div>
        <SiteFooter />
      </div>
    </div>
  );
}

function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 flex h-10 items-center border-b-[0.55px] border-line bg-white px-[22px] text-[8.79px] font-semibold leading-[11.4px]">
      <span className="relative text-ink-800">
        Home
        <span className="absolute -bottom-[2px] left-0 h-px w-full bg-ink-800" />
      </span>
      <span className="ml-[17px] text-ink-600">Exclusive</span>
      <span className="ml-auto text-ink-800">Log In</span>
      <span className="ml-3 flex h-[27px] items-center rounded-[4.4px] bg-[var(--accent)] px-[13px] text-white">Join</span>
      <span className="ml-[9px] flex size-5 items-center justify-center rounded-[10px] bg-surface-paper">
        <PaperPlaneTilt size={9} className="text-ink-800" />
      </span>
    </header>
  );
}

function ProfileColumn() {
  const highlights = ["Yoga", "Recipes", "Studio", "Q&A", "Travel", "Tips"];
  return (
    <div className="flex w-[211px] shrink-0 flex-col gap-[13.7px] py-[11px]">
      <div className="overflow-hidden rounded-b-[8.8px] rounded-t-[13.2px] bg-surface-warm pb-[11px]">
        <div className="relative h-[220px] overflow-hidden rounded-[13.2px]">
          <Image src="/images/website-hero.webp" alt="" fill sizes="211px" className="object-cover" />
          <div className="absolute inset-x-0 bottom-0 h-[107px] bg-gradient-to-b from-transparent to-black/60" />
        </div>
        <div className="-mt-[29px] flex flex-col items-center gap-[8.2px] px-3">
          <div className="relative size-[59px] overflow-hidden rounded-full border-[1.65px] border-[var(--accent)] bg-white p-[3.3px]">
            <Image src="/images/website-a.webp" alt="" width={59} height={59} className="size-full rounded-full object-cover" />
          </div>
          <p className="-mt-[5px] flex items-center gap-[3.3px] text-[12.08px] font-semibold leading-[15.7px] text-ink-800">
            Maya Chen <SealCheck size={10} className="text-ink-800" />
          </p>
          <p className="text-center text-[7.69px] leading-[10px] text-ink-600">
            Yoga teacher &amp; wellness coach · slow living advocate. Sharing what’s helping me build a life that feels
            good, one mindful step at a time <span className="font-semibold text-[var(--accent)]">see more</span>
          </p>
          <div className="flex w-full gap-[5.5px] text-[8.79px] font-semibold leading-[11.4px]">
            <span className="flex h-[27px] flex-1 items-center justify-center rounded-[4.4px] bg-[var(--accent)] text-white">
              Send Enquiry
            </span>
            <span className="flex h-[26px] flex-1 items-center justify-center gap-[2.7px] rounded-[6.6px] border-[0.55px] border-line bg-white text-ink-800">
              Connect <CaretDown size={8} />
            </span>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-[9.9px] rounded-[8.8px] bg-surface-warm p-[6.6px]">
        <p className="text-[9.89px] font-semibold leading-[12.9px] text-ink-800">Highlights</p>
        <div className="flex gap-[4.4px] overflow-hidden">
          {highlights.map((h) => (
            <div key={h} className="flex w-[33px] shrink-0 flex-col items-center gap-[3.3px]">
              <Image src="/images/brand-mark.png" alt="" width={33} height={33} className="size-[33px] rounded-[6.6px]" />
              <span className="text-[5.49px] font-medium leading-[7.1px] text-ink-600">{h}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Tile({ className, icon = 11 }: { className?: string; icon?: number }) {
  return (
    <div className={cn("flex items-center justify-center bg-[#d0cecb]", className)}>
      <ImageIcon size={icon} className="text-ink-800" />
    </div>
  );
}

const meta = "text-[7.14px] leading-[9.3px] text-ink-500";
const caption = "text-[8.79px] font-medium leading-[11.4px] text-ink-800";
const rule = <hr className="my-[7.7px] border-0 border-t border-line-soft" />;

function FeedColumn() {
  return (
    <div className="flex w-[302px] shrink-0 flex-col pt-[11px]">
      <div className="flex gap-[5.5px] text-[7.69px] font-semibold leading-[10px]">
        <span className="rounded-[9.9px] bg-ink-800 px-[8.8px] py-[5px] text-white">All</span>
        <span className="rounded-[9.9px] border-[0.55px] border-line px-[8.8px] py-[5px] text-ink-600">Members Only</span>
        <span className="rounded-[9.9px] border-[0.55px] border-line px-[8.8px] py-[5px] text-ink-600">Public</span>
      </div>
      <p className="mt-[7.7px] text-[8.24px] font-semibold leading-[10.7px] text-ink-800">Recent</p>

      {/* Pinned carousel */}
      <div className="mt-[7.7px] flex flex-col gap-[6.6px]">
        <p className="flex items-center gap-[3px]">
          <PushPin size={7} className="text-ink-500" />
          <span className="text-[7.14px] font-semibold leading-[9.3px] text-ink-500">Pinned</span>
          <span className={cn(meta, "ml-[1px]")}>1h ago</span>
        </p>
        <div className="grid h-[187px] grid-cols-[175px_62px_62px] grid-rows-2 gap-[1.5px] overflow-hidden rounded-[8.8px]">
          <Tile className="row-span-2" icon={13} />
          <Tile />
          <Tile />
          <Tile />
          <div className="relative">
            <Tile className="size-full" />
            <span className="absolute inset-0 flex items-center justify-center bg-black/60 text-[13.18px] font-semibold text-white">
              +3
            </span>
          </div>
        </div>
        <p className={caption}>Sunday market haul + what’s in my studio bag this week</p>
      </div>
      {rule}
      <div className="flex flex-col gap-[4.4px]">
        <p className={meta}>2h ago</p>
        <p className={caption}>
          Three things I wish someone told me before my first year of teaching yoga: your body will not look like your
          students’ bodies, rest is a practice not a reward, and the…
        </p>
        <p className="text-[7.14px] font-semibold leading-[9.3px] text-ink-900">see more</p>
      </div>
      {rule}
      <div className="flex flex-col gap-[4.4px]">
        <p className={meta}>5h ago</p>
        <div className="grid h-[187px] grid-cols-[175px_1fr] grid-rows-2 gap-[1.5px] overflow-hidden rounded-[8.8px]">
          <Tile className="row-span-2" icon={13} />
          <Tile icon={13} />
          <Tile icon={13} />
        </div>
        <p className={cn(caption, "mt-1")}>Studio shoot</p>
      </div>
      {rule}
      <div className="flex flex-col gap-[4.4px]">
        <p className={meta}>18h ago</p>
        <div className="relative mx-auto flex h-[242px] w-[136px] items-center justify-center rounded-[8.8px] bg-[#242429]">
          <span className="flex size-[29px] items-center justify-center rounded-full bg-white/90">
            <Play size={10} weight="fill" className="text-ink-800" />
          </span>
          <span className="absolute bottom-[7px] right-[6px] rounded-[3.8px] bg-black/55 px-[5px] py-[2px] text-[6.59px] font-semibold leading-[8.6px] text-white">
            0:48
          </span>
        </div>
        <p className={caption}>Quick tip: reset your breath before a hard set</p>
      </div>
      {rule}
      <div className="flex flex-col gap-[4.4px]">
        <p className="flex justify-between">
          <span className={meta}>20h ago</span>
          <span className="rounded-[3.8px] bg-[#e6ecff] px-[5px] py-[2px] text-[6.04px] font-semibold leading-[7.9px] text-[#3753ca]">
            New Post
          </span>
        </p>
        <p className={caption}>“Zone 2 cardio this week — who’s in?”</p>
      </div>
      {rule}
      <div className="flex flex-col gap-[4.4px]">
        <p className="flex justify-between">
          <span className={meta}>2 days ago</span>
          <span className="flex items-center gap-[2px] rounded-[3.8px] bg-[#fce9e9] px-[5px] py-[2px] text-[6.04px] font-semibold leading-[7.9px] text-[#9c2227]">
            <Lock size={6} /> PPV
          </span>
        </p>
        <div className="relative flex h-[170px] items-center justify-center rounded-[8.8px] bg-[#242429]">
          <VideoCamera size={16} className="absolute text-white/30" />
          <span className="relative z-10 rounded-[5.5px] bg-white px-[8.8px] py-[5px] text-[7.69px] font-semibold leading-[10px] text-ink-800">
            Unlock · ₹99
          </span>
          <span className="absolute left-[13px] top-[11px] text-[6.59px] font-semibold text-white">16:9</span>
          <span className="absolute bottom-[11px] right-[14px] text-[6.59px] font-semibold text-white">0:32</span>
        </div>
        <p className={caption}>Full studio walkthrough + gear list (members bonus cut)</p>
      </div>
    </div>
  );
}

function SideColumn() {
  return (
    <div className="flex w-[165px] shrink-0 flex-col gap-[14px] pt-[11px]">
      <div className="flex flex-col items-center gap-[4.4px]">
        <div
          className="relative h-[154px] w-full overflow-hidden rounded-[13.2px] p-[11px]"
          style={{ background: "linear-gradient(180deg, var(--accent) 0%, #1f192f 100%)" }}
        >
          <span className="absolute -top-[44px] left-[88px] size-[121px] rounded-full bg-white/[0.08]" />
          <span className="relative inline-flex items-center gap-[3.3px] rounded-[4.4px] bg-white/[0.16] px-[5.5px] py-[2.7px] text-[6.04px] font-semibold leading-[7.9px] text-white">
            <span className="size-[3px] rounded-full bg-[#ff6666]" /> UPCOMING EVENT
          </span>
          <p className="relative mt-[60px] text-[10.99px] font-semibold leading-[14.3px] text-white">
            Live Q&amp;A: Building a
            <br />
            Slow Morning Routine
          </p>
          <span className="relative mt-[4px] inline-block rounded-[5.5px] bg-white px-[8.8px] py-[5px] text-[7.14px] font-semibold leading-[9.3px] text-ink-800">
            Set Reminder
          </span>
        </div>
        <span className="flex gap-[3.3px]" aria-hidden>
          <span className="h-[3px] w-[9px] rounded-full bg-ink-800" />
          <span className="size-[3px] rounded-full bg-line" />
          <span className="size-[3px] rounded-full bg-line" />
        </span>
      </div>
      <div className="flex flex-col gap-[7.1px]">
        <p className="flex items-center justify-between">
          <span className="text-[9.89px] font-semibold leading-[12.9px] text-ink-800">Subscriptions</span>
          <span className="text-[7.14px] font-semibold leading-[9.3px] text-ink-900">View all ›</span>
        </p>
        <Plan name="Community" price="₹199" blurb="Community posts & Lives" />
        <Plan name="Inner Circle" price="₹599" blurb="Everything + 1:1 access" />
      </div>
    </div>
  );
}

function Plan({ name, price, blurb }: { name: string; price: string; blurb: string }) {
  return (
    <div className="flex flex-col gap-[3.3px] rounded-[8.8px] border-[0.55px] border-line bg-surface-warm p-[11px]">
      <p className="text-[8.79px] font-semibold leading-[11.4px] text-ink-800">{name}</p>
      <p className="flex items-baseline gap-[1px]">
        <span className="text-[12.08px] font-semibold leading-[15.7px] text-ink-800">{price}</span>
        <span className="text-[7.14px] leading-[9.3px] text-ink-500">/mo</span>
      </p>
      <p className="text-[7.14px] leading-[9.3px] text-ink-600">{blurb}</p>
      <span className="mt-[2px] flex h-[27px] items-center justify-center rounded-[4.4px] bg-[var(--accent)] text-[8.79px] font-semibold text-white">
        Subscribe
      </span>
    </div>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t-[0.55px] border-line px-[44px] pb-[13px] pt-[18px]">
      <div className="flex items-center gap-[4px] text-[7.69px] font-semibold leading-[10px]">
        <Lightning size={9} className="text-ink-600" />
        <span className="text-ink-600">Powered by Creator-O</span>
        <span className="ml-auto flex items-center gap-[6px]">
          <Image src="/icons/instagram.svg" alt="" width={11} height={11} />
          <Image src="/icons/youtube.svg" alt="" width={11} height={11} />
          <Image src="/icons/tiktok.svg" alt="" width={11} height={11} />
        </span>
        <span className="ml-[10px] text-ink-800">2.4K Subscribers</span>
      </div>
      <hr className="my-3 border-0 border-t border-line-soft" />
      <div className="flex items-center justify-between">
        <span className="text-[7.14px] leading-[9.3px] text-ink-500">© 2026 Maya Chen · creators.app/mayachen</span>
        <span className="rounded-[5.5px] border-[0.55px] border-line bg-surface-warm px-[11px] py-[6px] text-[7.69px] font-semibold leading-[10px] text-ink-800">
          Create your own website
        </span>
      </div>
    </footer>
  );
}

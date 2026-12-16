"use client";

import { CreditCard, Image as ImageIcon, LinkSimple } from "@phosphor-icons/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { SitePreview } from "@/components/onboarding/SitePreview";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { useProfile } from "@/lib/client/auth-flow";
import { useSessionState } from "@/lib/client/session-store";
import { dmSans, figtree, urbanist } from "@/lib/fonts";

const COLORS = [
  { name: "Purple", value: "#592EFF" },
  { name: "Charcoal", value: "#000100" },
  { name: "Orange", value: "#FF4D00" },
  { name: "Red", value: "#E9281F" },
] as const;

const FONTS = [
  { name: "Geist", css: "var(--font-geist)", className: "" },
  { name: "Figtree", css: "var(--font-figtree)", className: figtree.variable },
  { name: "DM Sans", css: "var(--font-dm-sans)", className: dmSans.variable },
  { name: "Urbanist", css: "var(--font-urbanist)", className: urbanist.variable },
] as const;

type Look = { color: string; font: string };

export function WebsiteBuilder() {
  const router = useRouter();
  const [profile] = useProfile();
  const [look, setLook] = useSessionState<Look>("onboarding.look", { color: "Purple", font: "Geist" });
  const [saving, setSaving] = useState(false);

  const color = COLORS.find((c) => c.name === look.color) ?? COLORS[0];
  const font = FONTS.find((f) => f.name === look.font) ?? FONTS[0];
  const url = `creators.app/${profile.username || "aanya"}`;

  return (
    <main className={cn("min-h-dvh bg-white px-4 pb-16 pt-10 font-inter sm:px-12", figtree.variable, dmSans.variable, urbanist.variable)}>
      <header className="text-center">
        <h1 className="text-[26px] font-bold leading-[1.21] text-ink-800 sm:text-[30px] sm:leading-[36.3px]">Here&apos;s your website</h1>
        <p className="mt-1 text-[15px] leading-[18.2px] text-ink-600">
          Preview and customize the look — you can always change this later.
        </p>
      </header>

      <div className="mx-auto mt-[42px] grid max-w-[1335px] gap-[23px] xl:grid-cols-[800px_512px]">
        <div className="hidden overflow-x-auto md:block">
          <SitePreview accent={color.value} fontFamily={font.css} url={url} />
        </div>

        <div className="flex flex-col gap-[13px] xl:pt-1">
          <section
            aria-labelledby="make-it-yours"
            className="flex flex-col gap-6 rounded-2xl border border-line bg-white p-7 shadow-card-lg xl:h-[574px]"
          >
            <h2 id="make-it-yours" className="text-xl font-bold leading-[24.2px] text-ink-800">
              Make it yours
            </h2>
            <p className="text-[13px] leading-[15.7px] text-ink-600">Pick a look for your site. You can change this anytime.</p>

            <fieldset className="contents">
              <legend className="text-[13px] font-medium leading-[15.7px] text-ink-600">Color</legend>
              <div className="flex gap-4" role="radiogroup" aria-label="Color">
                {COLORS.map((c) => {
                  const selected = c.name === color.name;
                  return (
                    <button
                      key={c.name}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setLook({ ...look, color: c.name })}
                      className="flex w-12 flex-col items-center gap-1.5 outline-none"
                    >
                      <span
                        className={cn(
                          "flex size-12 items-center justify-center rounded-full border-2 transition-colors",
                          selected ? "border-ink-950" : "border-transparent hover:border-line",
                        )}
                      >
                        <span className="size-9 rounded-full" style={{ background: c.value }} />
                      </span>
                      <span className="text-[11px] leading-[13.3px] text-ink-500">{c.name}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="contents">
              <legend className="text-[13px] font-medium leading-[15.7px] text-ink-600">Font</legend>
              <div className="flex flex-col gap-2.5" role="radiogroup" aria-label="Font">
                {FONTS.map((f) => {
                  const selected = f.name === font.name;
                  return (
                    <button
                      key={f.name}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setLook({ ...look, font: f.name })}
                      className={cn(
                        "flex h-11 items-center gap-3 rounded-[10px] bg-surface-warm px-3.5 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ink-900/20",
                        selected ? "h-[46px] border-[1.5px] border-ink-950" : "border border-line hover:border-ink-300",
                      )}
                    >
                      <span className="text-lg leading-[23.4px] text-ink-800" style={{ fontFamily: f.css }}>
                        Aa
                      </span>
                      <span className="text-[13px] leading-[15.7px] text-ink-800">{f.name}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </section>

          <section className="flex flex-col gap-6 rounded-2xl border border-line bg-white p-7 shadow-card-lg" aria-label="What you get">
            <Perk icon={<ImageIcon size={19} />}>Post exclusive content for your subscribers</Perk>
            <Perk icon={<CreditCard size={19} />}>Sell memberships &amp; one-off unlocks</Perk>
            <Perk icon={<LinkSimple size={19} />}>Replace every other bio link with this one</Perk>
          </section>
        </div>
      </div>

      <div className="mx-auto mt-[42px] flex max-w-[1335px] flex-col gap-[17px] sm:flex-row">
        <Button
          variant="brand"
          loading={saving}
          className="h-16 px-6 font-inter font-medium leading-[19.4px]"
          style={{ background: color.value }}
          onClick={() => {
            setSaving(true);
            router.push("/bookings");
          }}
        >
          Complete Building the Website
        </Button>
        <Button
          variant="outline"
          className="h-16 bg-surface-paper px-[39px] font-inter !font-normal leading-[19.4px] text-ink-800"
          onClick={() => router.push("/bookings")}
        >
          Skip to Dashboard
        </Button>
      </div>
    </main>
  );
}

function Perk({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-base leading-[19.4px] text-ink-600">
      <span className="text-ink-800" aria-hidden>
        {icon}
      </span>
      {children}
    </p>
  );
}

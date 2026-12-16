"use client";

import Image from "next/image";
import { cn } from "@/lib/cn";

/** 90px avatar slot: grey placeholder with a "+" badge, or the cropped photo with "Replace Photo". */
export function AvatarPicker({
  photo,
  invalid,
  onPick,
}: {
  photo: string | null;
  invalid?: boolean;
  onPick: () => void;
}) {
  if (photo) {
    return (
      <div className="flex flex-col items-center gap-1.5">
        <button
          type="button"
          onClick={onPick}
          aria-label="Replace profile photo"
          className="size-[90px] rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ink-900/25"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- local data URL from the cropper */}
          <img src={photo} alt="Your profile photo" className="size-[85px] rounded-full object-cover" />
        </button>
        <button
          type="button"
          onClick={onPick}
          className="font-inter text-[13px] font-medium leading-[15.7px] text-ink-600 underline underline-offset-2 hover:text-ink-900"
        >
          Replace Photo
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={onPick}
      aria-label={invalid ? "Upload a profile photo (required)" : "Upload a profile photo"}
      className="relative size-[90px] rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ink-900/25 focus-visible:ring-offset-2"
    >
      <span
        className={cn(
          "flex size-[90px] items-center justify-center rounded-full bg-[#d9d9d9] transition-colors hover:bg-[#d0d0d0]",
          invalid && "border-2 border-danger-soft",
        )}
      >
        <Image src="/icons/user.svg" alt="" width={45} height={45} aria-hidden />
      </span>
      <span
        aria-hidden
        className="absolute bottom-0 right-0 flex size-[22px] items-center justify-center rounded-full bg-ink-800 font-inter text-sm font-bold leading-none text-white"
      >
        +
      </span>
    </button>
  );
}

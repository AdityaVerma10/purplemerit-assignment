"use client";

import { DeviceMobile, Envelope } from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";
import { AuthCard } from "./AuthCard";

/**
 * "3a — Sign In or Sign Up" card: brand mark, heading, a method switch,
 * the method's form, and (for email) the social sign-in buttons.
 */
export function WelcomeCard({
  method,
  children,
  showSocial,
}: {
  method: "email" | "phone";
  children: React.ReactNode;
  showSocial?: boolean;
}) {
  return (
    <AuthCard aria-labelledby="welcome-title">
      <div className="flex flex-col items-center gap-6 px-6 pb-8 pt-10 sm:px-12 sm:pt-12">
        <Image
          src="/images/brand-mark.png"
          alt="Creators.app"
          width={72}
          height={72}
          priority
          className="size-[72px] rounded-full"
        />
        <div className="flex w-full flex-col gap-1 text-center">
          <h1 id="welcome-title" className="text-xl font-semibold leading-7 text-ink-800">
            Welcome to Creators.app
          </h1>
          <p className="text-base leading-6 text-ink-600">Please sign in or sign up below.</p>
        </div>
        <div className="flex w-full flex-col gap-6">
          <div className="flex h-6 items-center justify-between">
            <label htmlFor="auth-identifier" className="text-base font-semibold leading-6 text-ink-800">
              {method === "email" ? "Email" : "Mobile number"}
            </label>
            <Link
              href={method === "email" ? "/login/phone" : "/login"}
              className="flex items-center gap-1.5 rounded text-base font-semibold leading-6 text-ink-600 outline-none transition-colors hover:text-ink-900 focus-visible:ring-2 focus-visible:ring-ink-900/20"
            >
              {method === "email" ? (
                <DeviceMobile size={16} className="text-ink-800" aria-hidden />
              ) : (
                <Envelope size={16} className="text-ink-800" aria-hidden />
              )}
              {method === "email" ? "Use Mobile Number" : "Use Email"}
            </Link>
          </div>
          {children}
        </div>
      </div>
      {showSocial ? (
        <div className="flex flex-col gap-3 border-t border-line-soft px-6 pb-10 pt-8 sm:px-12 sm:pb-12">
          <SocialButton provider="Google" />
          <SocialButton provider="Apple" />
        </div>
      ) : null}
    </AuthCard>
  );
}

function SocialButton({ provider }: { provider: "Google" | "Apple" }) {
  return (
    <a
      href={`/api/auth/oauth/${provider.toLowerCase()}`}
      className="flex h-[42px] items-center justify-center gap-2.5 rounded-xl border border-line bg-surface-paper px-6 text-base font-semibold leading-6 text-ink-800 outline-none transition-colors hover:bg-[#f3f2ee] focus-visible:ring-2 focus-visible:ring-ink-900/20"
    >
      <Image src={`/icons/${provider.toLowerCase()}.svg`} alt="" width={20} height={20} aria-hidden />
      Sign in with {provider}
    </a>
  );
}

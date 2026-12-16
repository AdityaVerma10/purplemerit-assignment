"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { AuthStepCard, StepHeading } from "@/components/auth/AuthCard";
import { BackButton } from "@/components/auth/BackButton";
import { EmailChip } from "@/components/auth/EmailChip";
import { Button } from "@/components/ui/Button";
import { api } from "@/lib/client/api";
import { useAuthEmail } from "@/lib/client/auth-flow";

export function ResetSentStep() {
  const router = useRouter();
  const [email] = useAuthEmail();
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  async function resend() {
    setStatus("sending");
    await api("/api/auth/reset", { body: { email } }).catch(() => undefined);
    setStatus("sent");
  }

  return (
    <AuthStepCard aria-label="Check your inbox">
      <BackButton href="/forgot-password" />
      <EmailChip email={email} />
      <StepHeading title="Check your inbox">We&apos;ve sent a password reset link to {email || "your email"}.</StepHeading>
      <Button fullWidth onClick={() => router.push("/login/password")}>
        Back to Log In
      </Button>
      <p className="font-inter text-[13px] leading-[15.7px] text-ink-500" aria-live="polite">
        {status === "sent" ? (
          "Sent again — check your inbox."
        ) : (
          <>
            Didn&apos;t get it?{" "}
            <button type="button" onClick={resend} disabled={status === "sending"} className="hover:text-ink-900 hover:underline">
              Resend link
            </button>
          </>
        )}
      </p>
    </AuthStepCard>
  );
}

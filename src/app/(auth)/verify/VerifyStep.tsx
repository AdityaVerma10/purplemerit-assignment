"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { AuthStepCard, StepHeading } from "@/components/auth/AuthCard";
import { BackButton } from "@/components/auth/BackButton";
import { OtpInput } from "@/components/auth/OtpInput";
import { Button } from "@/components/ui/Button";
import { FieldError } from "@/components/ui/FieldError";
import { api, ApiError } from "@/lib/client/api";
import { useAuthPhone } from "@/lib/client/auth-flow";

const RESEND_AFTER = 30;

export function VerifyStep() {
  const router = useRouter();
  const errorId = useId();
  const [phone] = useAuthPhone();
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(RESEND_AFTER);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const t = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [secondsLeft]);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (code.length !== 6) return;
    setLoading(true);
    try {
      const { next } = await api<{ next: string }>("/api/auth/otp/verify", { body: { phone, code } });
      router.push(next);
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Something went wrong.");
      setLoading(false);
    }
  }

  async function resend() {
    setSecondsLeft(RESEND_AFTER);
    setCode("");
    setError(null);
    await api("/api/auth/otp", { body: { phone } }).catch(() => undefined);
  }

  const mmss = `00:${String(secondsLeft).padStart(2, "0")}`;

  return (
    <AuthStepCard aria-labelledby="verify-title">
      <BackButton href="/login/phone" label="Change mobile number" />
      <div id="verify-title">
        <StepHeading title="Enter verification code">
          We sent a 6-digit code to {phone || "your phone"}.
        </StepHeading>
      </div>
      <form id="otp-form" onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
        <OtpInput
          value={code}
          autoFocus
          invalid={Boolean(error)}
          describedBy={error ? errorId : undefined}
          onChange={(next) => {
            setCode(next);
            if (error) setError(null);
          }}
        />
        {error ? <FieldError id={errorId}>{error}</FieldError> : null}
        <p className="flex justify-center gap-1 text-xs leading-4" aria-live="polite">
          <span className="text-ink-600">Didn&apos;t get a code?</span>
          {secondsLeft > 0 ? (
            <span className="text-ink-800">Resend in {mmss}</span>
          ) : (
            <button type="button" onClick={resend} className="font-medium text-ink-900 underline-offset-2 hover:underline">
              Resend code
            </button>
          )}
        </p>
      </form>
      <Button type="submit" form="otp-form" fullWidth disabled={code.length !== 6} loading={loading}>
        Verify
      </Button>
    </AuthStepCard>
  );
}

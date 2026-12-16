"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { AuthStepCard, StepHeading } from "@/components/auth/AuthCard";
import { BackButton } from "@/components/auth/BackButton";
import { EmailChip } from "@/components/auth/EmailChip";
import { Button } from "@/components/ui/Button";
import { FieldError } from "@/components/ui/FieldError";
import { api, ApiError } from "@/lib/client/api";
import { useAuthEmail } from "@/lib/client/auth-flow";

export function ResetRequestStep() {
  const router = useRouter();
  const [email] = useAuthEmail();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function send() {
    setLoading(true);
    try {
      await api("/api/auth/reset", { body: { email } });
      router.push("/forgot-password/sent");
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Something went wrong.");
      setLoading(false);
    }
  }

  return (
    <AuthStepCard aria-label="Reset your password">
      <BackButton href="/login/password" label="Back to password" />
      <EmailChip email={email} />
      <StepHeading title="Reset your password">We&apos;ll send a reset link to the email above.</StepHeading>
      {error ? <FieldError>{error}</FieldError> : null}
      <Button fullWidth onClick={send} loading={loading} disabled={!email}>
        Send Reset Link
      </Button>
    </AuthStepCard>
  );
}

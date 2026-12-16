"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { AuthStepCard, StepHeading } from "@/components/auth/AuthCard";
import { BackButton } from "@/components/auth/BackButton";
import { EmailChip } from "@/components/auth/EmailChip";
import { PasswordField } from "@/components/auth/PasswordField";
import { Button } from "@/components/ui/Button";
import { FieldError } from "@/components/ui/FieldError";
import { api, ApiError } from "@/lib/client/api";
import { useAuthEmail } from "@/lib/client/auth-flow";

export function PasswordStep() {
  const router = useRouter();
  const errorId = useId();
  const [email] = useAuthEmail();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!password) return;
    setLoading(true);
    try {
      const { next } = await api<{ next: string }>("/api/auth/login", { body: { email, password } });
      router.push(next);
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Something went wrong.");
      setLoading(false);
    }
  }

  return (
    <AuthStepCard aria-labelledby="password-title">
      <BackButton href="/login" label="Back to email" />
      <EmailChip email={email} />
      <StepHeading title="Enter your password">Welcome back! Enter your password to continue.</StepHeading>
      <form id="password-form" onSubmit={onSubmit} noValidate className="flex flex-col gap-2">
        <label htmlFor="password" className="sr-only" id="password-title">
          Password
        </label>
        <PasswordField
          id="password"
          name="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          autoFocus
          value={password}
          invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          onChange={(e) => {
            setPassword(e.target.value);
            if (error) setError(null);
          }}
        />
        {error ? <FieldError id={errorId}>{error}</FieldError> : null}
        <div className="flex justify-end">
          <Link
            href="/forgot-password"
            className="text-base font-semibold leading-6 text-ink-900 underline-offset-4 hover:underline"
          >
            Forgot password?
          </Link>
        </div>
      </form>
      <Button type="submit" form="password-form" fullWidth disabled={!password} loading={loading}>
        Log In
      </Button>
    </AuthStepCard>
  );
}

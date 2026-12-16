"use client";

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
import { isStrongPassword } from "@/lib/validation";

const WEAK = "Password must be 8+ characters and include a letter, a number, and a symbol.";

export function CreatePasswordStep() {
  const router = useRouter();
  const hintId = useId();
  const [email] = useAuthEmail();
  const [password, setPassword] = useState("");
  const [touched, setTouched] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const strong = isStrongPassword(password);
  // Show the rule as an error once the user has left the field (or tried to submit) with a weak password.
  const showWeak = touched && password.length > 0 && !strong;
  const error = serverError ?? (showWeak ? WEAK : null);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setTouched(true);
    if (!strong) return;
    setLoading(true);
    try {
      const { next } = await api<{ next: string }>("/api/auth/signup", { body: { email, password } });
      router.push(next);
    } catch (e) {
      setServerError(e instanceof ApiError ? e.message : "Something went wrong.");
      setLoading(false);
    }
  }

  return (
    <AuthStepCard aria-labelledby="create-title">
      <BackButton href="/login" label="Back to email" />
      <EmailChip email={email} />
      <StepHeading title="Create a password">You&apos;re creating a new Creators.app account.</StepHeading>
      <form id="signup-form" onSubmit={onSubmit} noValidate className="flex flex-col gap-3">
        <label htmlFor="new-password" id="create-title" className="sr-only">
          Create a password
        </label>
        <PasswordField
          id="new-password"
          name="new-password"
          autoComplete="new-password"
          placeholder="Create a password"
          autoFocus
          value={password}
          invalid={Boolean(error)}
          thinError
          aria-describedby={hintId}
          onBlur={() => setTouched(true)}
          onChange={(e) => {
            setPassword(e.target.value);
            setServerError(null);
          }}
        />
        {error ? (
          <FieldError id={hintId} className="sm:-mr-6 sm:whitespace-nowrap">
            {error}
          </FieldError>
        ) : (
          <p id={hintId} className="font-inter text-xs leading-[14.5px] text-ink-500">
            Use 8+ characters with a mix of letters, numbers &amp; symbols.
          </p>
        )}
      </form>
      <Button type="submit" form="signup-form" fullWidth disabled={!strong} loading={loading}>
        Create Account
      </Button>
    </AuthStepCard>
  );
}

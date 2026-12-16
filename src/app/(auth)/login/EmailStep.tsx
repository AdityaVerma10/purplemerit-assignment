"use client";

import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { WelcomeCard } from "@/components/auth/WelcomeCard";
import { Button } from "@/components/ui/Button";
import { FieldError } from "@/components/ui/FieldError";
import { TextField } from "@/components/ui/TextField";
import { api, ApiError } from "@/lib/client/api";
import { useAuthEmail } from "@/lib/client/auth-flow";
import { isValidEmail } from "@/lib/validation";

export function EmailStep() {
  const router = useRouter();
  const errorId = useId();
  const [savedEmail, setSavedEmail] = useAuthEmail();
  const [email, setEmail] = useState(savedEmail);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const value = email.trim();
    if (!isValidEmail(value)) {
      setError("Please enter a valid email address.");
      return;
    }
    setLoading(true);
    try {
      const { exists } = await api<{ exists: boolean }>("/api/auth/lookup", { body: { email: value } });
      setSavedEmail(value);
      router.push(exists ? "/login/password" : "/signup");
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Something went wrong.");
      setLoading(false);
    }
  }

  return (
    <WelcomeCard method="email" showSocial>
      <form onSubmit={onSubmit} noValidate className="flex flex-col">
        <TextField
          id="auth-identifier"
          type="email"
          name="email"
          autoComplete="email"
          inputMode="email"
          placeholder="you@email.com"
          value={email}
          invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError(null);
          }}
        />
        {error ? (
          <FieldError id={errorId} className="mt-6">
            {error}
          </FieldError>
        ) : null}
        <Button type="submit" fullWidth className="mt-6" disabled={!email.trim()} loading={loading}>
          Continue with Email
        </Button>
      </form>
    </WelcomeCard>
  );
}

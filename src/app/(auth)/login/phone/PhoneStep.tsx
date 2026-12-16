"use client";

import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { WelcomeCard } from "@/components/auth/WelcomeCard";
import { Button } from "@/components/ui/Button";
import { FieldError } from "@/components/ui/FieldError";
import { TextField } from "@/components/ui/TextField";
import { api, ApiError } from "@/lib/client/api";
import { useAuthPhone } from "@/lib/client/auth-flow";
import { formatIndianMobile, isValidIndianMobile } from "@/lib/validation";

export function PhoneStep() {
  const router = useRouter();
  const errorId = useId();
  const [savedPhone, setSavedPhone] = useAuthPhone();
  const [phone, setPhone] = useState(savedPhone);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!isValidIndianMobile(phone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    setLoading(true);
    try {
      await api("/api/auth/otp", { body: { phone } });
      setSavedPhone(phone);
      router.push("/verify");
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Something went wrong.");
      setLoading(false);
    }
  }

  return (
    <WelcomeCard method="phone">
      <form onSubmit={onSubmit} noValidate className="flex flex-col">
        <TextField
          id="auth-identifier"
          type="tel"
          name="phone"
          autoComplete="tel-national"
          inputMode="tel"
          placeholder="+91 00000 00000"
          value={phone}
          invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          onChange={(e) => {
            setPhone(formatIndianMobile(e.target.value));
            if (error) setError(null);
          }}
        />
        {error ? (
          <FieldError id={errorId} className="mt-6">
            {error}
          </FieldError>
        ) : null}
        <Button type="submit" fullWidth className="mt-6" disabled={!isValidIndianMobile(phone)} loading={loading}>
          Send Code
        </Button>
      </form>
    </WelcomeCard>
  );
}

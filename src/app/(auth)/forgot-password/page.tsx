import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { PASSWORD_CARD_HEIGHT } from "@/components/auth/AuthCard";
import { ResetRequestStep } from "./ResetRequestStep";

export const metadata: Metadata = { title: "Reset your password" };

export default function ForgotPasswordPage() {
  return (
    <AuthShell alignAsHeight={PASSWORD_CARD_HEIGHT}>
      <ResetRequestStep />
    </AuthShell>
  );
}

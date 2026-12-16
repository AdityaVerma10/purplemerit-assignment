import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { PASSWORD_CARD_HEIGHT } from "@/components/auth/AuthCard";
import { ResetSentStep } from "./ResetSentStep";

export const metadata: Metadata = { title: "Check your inbox" };

export default function ResetSentPage() {
  return (
    <AuthShell alignAsHeight={PASSWORD_CARD_HEIGHT}>
      <ResetSentStep />
    </AuthShell>
  );
}

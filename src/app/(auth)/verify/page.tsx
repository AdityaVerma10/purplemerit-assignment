import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { VerifyStep } from "./VerifyStep";

export const metadata: Metadata = { title: "Enter verification code" };

export default function VerifyPage() {
  return (
    <AuthShell>
      <VerifyStep />
    </AuthShell>
  );
}

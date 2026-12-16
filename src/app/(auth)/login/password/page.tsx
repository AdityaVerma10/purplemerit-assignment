import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { PasswordStep } from "./PasswordStep";

export const metadata: Metadata = { title: "Enter your password" };

export default function PasswordPage() {
  return (
    <AuthShell>
      <PasswordStep />
    </AuthShell>
  );
}

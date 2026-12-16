import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { PhoneStep } from "./PhoneStep";

export const metadata: Metadata = { title: "Sign in with your mobile number" };

export default function PhoneLoginPage() {
  return (
    <AuthShell veil="light">
      <PhoneStep />
    </AuthShell>
  );
}

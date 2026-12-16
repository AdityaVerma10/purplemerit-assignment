import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { EmailStep } from "./EmailStep";

export const metadata: Metadata = {
  title: "Sign in or sign up",
  description: "Sign in or create your Creators.app account with email, mobile number, Google or Apple.",
};

export default function LoginPage() {
  return (
    <AuthShell veil="light">
      <EmailStep />
    </AuthShell>
  );
}

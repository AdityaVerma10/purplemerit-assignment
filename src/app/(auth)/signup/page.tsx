import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { CreatePasswordStep } from "./CreatePasswordStep";

export const metadata: Metadata = { title: "Create your account" };

export default function SignupPage() {
  return (
    <AuthShell>
      <CreatePasswordStep />
    </AuthShell>
  );
}

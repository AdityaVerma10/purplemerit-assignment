import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { ProfileForm } from "./ProfileForm";

export const metadata: Metadata = { title: "Complete your profile" };

/** The design pins the profile card 222px from the top of a 960px frame. */
const ALIGN_AS = 960 - 222 * 2;

export default function ProfilePage() {
  return (
    <AuthShell alignAsHeight={ALIGN_AS}>
      <ProfileForm />
    </AuthShell>
  );
}

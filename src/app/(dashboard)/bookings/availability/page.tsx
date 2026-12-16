import type { Metadata } from "next";
import { AvailabilityEditor } from "@/components/availability/AvailabilityEditor";

export const metadata: Metadata = {
  title: "Availability & pricing",
  description: "Set when people can book you, and what your calls cost.",
};

export default function AvailabilityPage() {
  return <AvailabilityEditor />;
}

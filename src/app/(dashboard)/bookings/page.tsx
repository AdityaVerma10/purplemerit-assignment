import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingsHome } from "./BookingsHome";

export const metadata: Metadata = {
  title: "Bookings",
  description: "Manage 1:1 call requests from fans and brands, and your upcoming calls.",
};

export default function BookingsPage() {
  return (
    <Suspense fallback={null}>
      <BookingsHome />
    </Suspense>
  );
}

import { LandingPage } from "@/components/landing/LandingPage";
import { cn } from "@/lib/cn";
import { StableCenter } from "./StableCenter";

/**
 * Every auth screen is a card floating over the landing page, which is washed
 * out with a white veil + backdrop blur (Figma: white 80% / blur 4 on the
 * first step, white 50% / blur 18.6 on the following steps).
 */
export function AuthShell({
  children,
  veil = "strong",
  alignAsHeight,
}: {
  children: React.ReactNode;
  veil?: "light" | "strong";
  alignAsHeight?: number;
}) {
  return (
    <div className="relative min-h-dvh overflow-hidden">
      <div className="pointer-events-none absolute inset-0 select-none">
        <LandingPage inert />
      </div>
      <div
        aria-hidden
        className={cn(
          "absolute inset-0",
          veil === "light" ? "bg-white/80 backdrop-blur-[2px]" : "bg-white/50 backdrop-blur-[9.3px]",
        )}
      />
      <main>
        <StableCenter alignAsHeight={alignAsHeight}>{children}</StableCenter>
      </main>
    </div>
  );
}

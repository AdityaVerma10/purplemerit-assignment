import { Warning } from "@phosphor-icons/react/dist/ssr";
import { cn } from "@/lib/cn";

/** Red helper line with the Phosphor warning icon — Inter 12/14.5 in the design. */
export function FieldError({
  id,
  children,
  tone = "danger",
  iconSize = 14,
  iconClassName = "text-ink-800",
  className,
}: {
  id?: string;
  children: React.ReactNode;
  /** `danger` = #DB332E (auth), `deep` = #9C2226 (profile photo errors). */
  tone?: "danger" | "deep";
  iconSize?: number;
  iconClassName?: string;
  className?: string;
}) {
  return (
    <p
      id={id}
      role="alert"
      className={cn(
        "flex items-center gap-1.5 font-inter text-xs leading-[14.5px]",
        tone === "danger" ? "text-danger" : "text-danger-text",
        className,
      )}
    >
      <Warning size={iconSize} className={cn("shrink-0", iconClassName)} aria-hidden />
      <span>{children}</span>
    </p>
  );
}

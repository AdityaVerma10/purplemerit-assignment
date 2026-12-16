import { cn } from "@/lib/cn";

/** Height of the "Enter your password" card; the recovery cards keep its top edge. */
export const PASSWORD_CARD_HEIGHT = 458;

/** 560px card, 24px radius, 1px #E2E0E6 border, 0 4 12 rgba(0,0,0,.08). */
export function AuthCard({ children, className, ...rest }: React.ComponentProps<"section">) {
  return (
    <section
      className={cn(
        "w-full max-w-[560px] rounded-3xl border border-line bg-white shadow-card animate-pop-in",
        className,
      )}
      {...rest}
    >
      {children}
    </section>
  );
}

/** Steps after the first one use a single 48px-padded column with 24px gaps. */
export function AuthStepCard({ children, className, ...rest }: React.ComponentProps<"section">) {
  return (
    <AuthCard className={cn("flex flex-col gap-6 p-6 sm:p-12", className)} {...rest}>
      {children}
    </AuthCard>
  );
}

export function StepHeading({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <h1 className="text-lg font-medium leading-7 text-ink-800">{title}</h1>
      {children ? <p className="text-base leading-6 text-ink-600">{children}</p> : null}
    </div>
  );
}

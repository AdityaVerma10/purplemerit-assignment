"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef } from "react";

/**
 * Lets a page with unsaved work intercept in-app navigation. The page registers
 * a handler; links rendered through <GuardedLink> ask it before navigating.
 */
type Interceptor = (proceed: () => void) => boolean; // return true to block

type Ctx = {
  setInterceptor: (fn: Interceptor | null) => void;
  navigate: (href: string) => void;
};

const GuardContext = createContext<Ctx | null>(null);

export function NavigationGuardProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const interceptor = useRef<Interceptor | null>(null);

  const navigate = useCallback(
    (href: string) => {
      const go = () => router.push(href);
      if (interceptor.current && interceptor.current(go)) return;
      go();
    },
    [router],
  );

  const value = useMemo<Ctx>(
    () => ({ setInterceptor: (fn) => (interceptor.current = fn), navigate }),
    [navigate],
  );

  return <GuardContext.Provider value={value}>{children}</GuardContext.Provider>;
}

export function useNavigationGuard() {
  const ctx = useContext(GuardContext);
  if (!ctx) throw new Error("useNavigationGuard must be used inside NavigationGuardProvider");
  return ctx;
}

/** Register an interceptor while `active`; also warns on tab close / reload. */
export function useBlockNavigation(active: boolean, onBlocked: (proceed: () => void) => void) {
  const { setInterceptor } = useNavigationGuard();
  useEffect(() => {
    if (!active) {
      setInterceptor(null);
      return;
    }
    setInterceptor((proceed) => {
      onBlocked(proceed);
      return true;
    });
    const beforeUnload = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", beforeUnload);
    return () => {
      setInterceptor(null);
      window.removeEventListener("beforeunload", beforeUnload);
    };
  }, [active, onBlocked, setInterceptor]);
}

export function GuardedLink({
  href,
  onClick,
  ...rest
}: React.ComponentProps<typeof Link> & { href: string }) {
  const { navigate } = useNavigationGuard();
  return (
    <Link
      href={href}
      onClick={(e) => {
        onClick?.(e);
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        navigate(href);
      }}
      {...rest}
    />
  );
}

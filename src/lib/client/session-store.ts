"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Minimal sessionStorage-backed store. Values survive a refresh mid-flow
 * (e.g. on the OTP screen) without needing a global state library.
 */
type Listener = () => void;
const listeners = new Set<Listener>();
const cache = new Map<string, unknown>();

function read<T>(key: string, fallback: T): T {
  if (cache.has(key)) return cache.get(key) as T;
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.sessionStorage.getItem(key);
    const value = raw === null ? fallback : (JSON.parse(raw) as T);
    cache.set(key, value);
    return value;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  cache.set(key, value);
  try {
    window.sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage can be unavailable (private mode) — the in-memory cache still works */
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: Listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useSessionState<T>(key: string, fallback: T): [T, (next: T) => void] {
  const value = useSyncExternalStore(
    subscribe,
    () => read(key, fallback),
    () => fallback,
  );
  const set = useCallback((next: T) => write(key, next), [key]);
  return [value, set];
}

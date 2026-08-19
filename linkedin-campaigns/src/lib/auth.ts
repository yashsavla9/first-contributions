"use client";

import { useMemo, useSyncExternalStore } from "react";

// Demo auth: a localStorage session so the walkthrough has a real login/logout
// flow. Real build: replaced by Better Auth's client (its own useSession etc.).

const SESSION_KEY = "demo_session";

export interface Session {
  email: string;
}

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function emit() {
  listeners.forEach((l) => l());
}

function rawSession(): string | null {
  return localStorage.getItem(SESSION_KEY);
}

export function useSession(): Session | null {
  const raw = useSyncExternalStore(subscribe, rawSession, () => null);
  return useMemo(() => {
    if (!raw) return null;
    try {
      return JSON.parse(raw) as Session;
    } catch {
      return null;
    }
  }, [raw]);
}

export function getSession(): Session | null {
  if (typeof window === "undefined") return null;
  const raw = rawSession();
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Session;
  } catch {
    return null;
  }
}

export function signIn(email: string) {
  localStorage.setItem(SESSION_KEY, JSON.stringify({ email }));
  emit();
}

export function signOut() {
  localStorage.removeItem(SESSION_KEY);
  emit();
}

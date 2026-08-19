"use client";

import { generateLeads, SEED_SEARCHES, SEED_USERS } from "./mock-data";
import { AppUser, Lead, Search } from "./types";

// ─── Demo data layer ────────────────────────────────────────────────────────
// localStorage-backed so the walkthrough feels alive: creating a search shows
// "fetching" for ~20s, then flips to "complete" with generated leads — the
// same UX the real Vayne webhook + poller will produce.
//
// Real build: this file's functions become fetch() calls to our API; every
// page already goes through this module, so nothing else changes.

const FETCH_DURATION_MS = 20_000;
const K = { searches: "demo_searches", users: "demo_users", leads: "demo_leads_" };

function read<T>(key: string, seed: T): T {
  if (typeof window === "undefined") return seed;
  const raw = localStorage.getItem(key);
  if (!raw) {
    localStorage.setItem(key, JSON.stringify(seed));
    return seed;
  }
  try {
    return JSON.parse(raw) as T;
  } catch {
    return seed;
  }
}

const write = (key: string, value: unknown) =>
  localStorage.setItem(key, JSON.stringify(value));

// Flip user-created searches from fetching → complete once their time is up.
function settle(searches: Search[]): Search[] {
  let changed = false;
  const settled = searches.map((s) => {
    if (s.status !== "fetching") return s;
    const elapsed = Date.now() - new Date(s.createdAt).getTime();
    if (elapsed < FETCH_DURATION_MS) return s;
    changed = true;
    const count = 20 + (Math.abs(s.id.charCodeAt(0) * 7 + s.id.length) % 35);
    write(K.leads + s.id, generateLeads(s.id, count));
    return {
      ...s,
      status: "complete" as const,
      resultCount: count,
      completedAt: new Date().toISOString(),
    };
  });
  if (changed) write(K.searches, settled);
  return settled;
}

export function getSearches(): Search[] {
  return settle(read(K.searches, SEED_SEARCHES)).sort(
    (a, b) => +new Date(b.createdAt) - +new Date(a.createdAt),
  );
}

export function getSearch(id: string): Search | undefined {
  return getSearches().find((s) => s.id === id);
}

export function createSearch(name: string, salesNavUrl: string, createdBy: string): Search {
  const search: Search = {
    id: `s-${Date.now().toString(36)}`,
    name,
    salesNavUrl,
    status: "fetching",
    resultCount: 0,
    createdBy,
    createdAt: new Date().toISOString(),
  };
  write(K.searches, [...read(K.searches, SEED_SEARCHES), search]);
  return search;
}

export function deleteSearch(id: string) {
  write(K.searches, read(K.searches, SEED_SEARCHES).filter((s) => s.id !== id));
  localStorage.removeItem(K.leads + id);
}

export function getLeads(searchId: string): Lead[] {
  const search = getSearch(searchId);
  if (!search || search.status !== "complete") return [];
  if (searchId.startsWith("seed-")) return generateLeads(searchId, search.resultCount);
  return read<Lead[]>(K.leads + searchId, []);
}

export function getUsers(): AppUser[] {
  return read(K.users, SEED_USERS);
}

export function inviteUser(email: string): AppUser {
  const user: AppUser = {
    id: `u-${Date.now().toString(36)}`,
    email,
    name: email.split("@")[0],
    status: "invited",
    addedAt: new Date().toISOString(),
  };
  write(K.users, [...read(K.users, SEED_USERS), user]);
  return user;
}

export function resetDemoData() {
  Object.keys(localStorage)
    .filter((k) => k.startsWith("demo_"))
    .forEach((k) => localStorage.removeItem(k));
}

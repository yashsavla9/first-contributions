import { AppUser, Lead, Search } from "./types";

// Seed data for demo mode. In the real build this file is deleted and
// lib/data.ts talks to the backend instead.

const FIRST = ["Priya", "Daniel", "Aisha", "Marco", "Elena", "Tom", "Sofia", "James", "Nina", "Ravi", "Laura", "Chen", "Maya", "Oscar", "Fatima", "Lukas"];
const LAST = ["Sharma", "Kowalski", "Okafor", "Rossi", "Petrova", "Becker", "Alvarez", "Whitfield", "Johansson", "Iyer", "Moreau", "Wei", "Haddad", "Lindgren", "Novak", "Tanaka"];
const TITLES = ["VP of Sales", "Head of Growth", "Founder & CEO", "Sales Director", "RevOps Manager", "CMO", "Business Development Lead", "Account Executive", "Head of Partnerships", "Chief Revenue Officer"];
const COMPANIES = ["Northwind Labs", "Brightpath", "Vectorly", "Bluefin Systems", "Craftbase", "Loopware", "Stackfield", "Orbita", "Finchly", "Quantica", "Heliodesk", "Marlowe & Co"];
const CITIES = ["London, UK", "Berlin, Germany", "Austin, TX", "Toronto, Canada", "Amsterdam, Netherlands", "Singapore", "Sydney, Australia", "Dublin, Ireland", "New York, NY", "Paris, France"];

// Deterministic pseudo-random so a given search always shows the same leads.
function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function generateLeads(searchId: string, count: number): Lead[] {
  let seed = 0;
  for (let i = 0; i < searchId.length; i++) seed = (seed * 31 + searchId.charCodeAt(i)) | 0;
  const rand = mulberry32(seed);
  const pick = <T,>(arr: T[]) => arr[Math.floor(rand() * arr.length)];

  return Array.from({ length: count }, (_, i) => {
    const first = pick(FIRST);
    const last = pick(LAST);
    const company = pick(COMPANIES);
    const slug = `${first}-${last}`.toLowerCase();
    const domain = company.toLowerCase().replace(/[^a-z]/g, "") + ".com";
    return {
      id: `${searchId}-lead-${i}`,
      searchId,
      fullName: `${first} ${last}`,
      title: pick(TITLES),
      company,
      location: pick(CITIES),
      linkedinUrl: `https://www.linkedin.com/in/${slug}-${Math.floor(rand() * 900 + 100)}`,
      email: `${first.toLowerCase()}.${last.toLowerCase()}@${domain}`,
      phone: `+1 ${Math.floor(rand() * 900 + 100)} ${Math.floor(rand() * 900 + 100)} ${Math.floor(rand() * 9000 + 1000)}`,
    };
  });
}

const daysAgo = (n: number) => new Date(Date.now() - n * 86400000).toISOString();

export const SEED_SEARCHES: Search[] = [
  {
    id: "seed-saas-founders",
    name: "SaaS founders — EU, 11-50 employees",
    salesNavUrl:
      "https://www.linkedin.com/sales/search/people?query=(filters%3AList((type%3AREGION%2Cvalues%3AList((id%3A91000002)))%2C(type%3ACOMPANY_HEADCOUNT%2Cvalues%3AList((id%3AC)))))",
    status: "complete",
    resultCount: 47,
    createdBy: "you@example.com",
    createdAt: daysAgo(6),
    completedAt: daysAgo(6),
  },
  {
    id: "seed-revops-us",
    name: "RevOps leaders — US fintech",
    salesNavUrl:
      "https://www.linkedin.com/sales/search/people?query=(filters%3AList((type%3AINDUSTRY%2Cvalues%3AList((id%3A43)))%2C(type%3AFUNCTION%2Cvalues%3AList((id%3A25)))))",
    status: "complete",
    resultCount: 32,
    createdBy: "you@example.com",
    createdAt: daysAgo(2),
    completedAt: daysAgo(2),
  },
  {
    id: "seed-invalid-url",
    name: "Agency owners — APAC",
    salesNavUrl: "https://www.linkedin.com/sales/search/people?query=expired-session-example",
    status: "failed",
    resultCount: 0,
    error: "Sales Navigator session expired — reconnect the LinkedIn account and retry.",
    createdBy: "teammate@example.com",
    createdAt: daysAgo(1),
  },
];

export const SEED_USERS: AppUser[] = [
  { id: "u1", email: "you@example.com", name: "You", status: "active", addedAt: daysAgo(30) },
  { id: "u2", email: "teammate@example.com", name: "Alex Teammate", status: "active", addedAt: daysAgo(12) },
  { id: "u3", email: "newhire@example.com", name: "Jordan Newhire", status: "invited", addedAt: daysAgo(1) },
];

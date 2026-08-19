export type SearchStatus = "pending" | "fetching" | "complete" | "failed";

export interface Search {
  id: string;
  name: string;
  salesNavUrl: string;
  status: SearchStatus;
  resultCount: number;
  error?: string;
  createdBy: string;
  createdAt: string; // ISO
  completedAt?: string;
}

export interface Lead {
  id: string;
  searchId: string;
  fullName: string;
  title: string;
  company: string;
  location: string;
  linkedinUrl: string;
  email: string;
  phone: string;
}

export interface AppUser {
  id: string;
  email: string;
  name: string;
  status: "active" | "invited";
  addedAt: string;
}

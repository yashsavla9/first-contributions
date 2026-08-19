"use client";

import { Lead } from "./types";

// Client-side CSV download — this mirrors Vayne's export format and works
// even on the static GitHub Pages demo.
export function downloadLeadsCsv(leads: Lead[], filename: string) {
  const header = ["Full Name", "Title", "Company", "Location", "LinkedIn URL", "Email", "Phone"];
  const escape = (v: string) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
  const rows = leads.map((l) =>
    [l.fullName, l.title, l.company, l.location, l.linkedinUrl, l.email, l.phone]
      .map(escape)
      .join(","),
  );
  const blob = new Blob([[header.join(","), ...rows].join("\n")], {
    type: "text/csv;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename.endsWith(".csv") ? filename : `${filename}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

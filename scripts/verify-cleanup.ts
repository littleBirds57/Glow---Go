import { neon } from "@neondatabase/serverless";

// One-shot verification/cleanup helper for /api/inquiry test rows.
// Usage: cd /home/team/shared/site && bun run scripts/verify-cleanup.ts <marker>
// Deletes any inquiries rows whose utm_source equals <marker> (default
// "render-deploy-verify") and prints the before/after counts.
const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is not set");
  process.exit(1);
}
const marker = process.argv[2] || "render-deploy-verify";
const sql = neon(url);

const before = await sql`select id, name, utm_source from inquiries where utm_source = ${marker}`;
console.log("rows with marker before:", JSON.stringify(before));

if (before.length > 0) {
  const del = await sql`delete from inquiries where utm_source = ${marker} returning id`;
  console.log("deleted ids:", JSON.stringify(del));
} else {
  console.log("nothing to delete");
}

const after = await sql`select count(*)::int as n from inquiries where utm_source = ${marker}`;
console.log("rows with marker after:", JSON.stringify(after));

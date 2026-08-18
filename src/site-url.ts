/**
 * Single source of truth for the site's canonical origin.
 *
 * SITE_URL is a build-time env var:
 *   - unset            → DEFAULT_SITE_URL (the sandbox preview URL) — local
 *                        preview keeps working unchanged, and the robots
 *                        noindex meta stays so the preview is never indexed
 *   - set to the live  → every canonical/og:url/JSON-LD url, robots.txt
 *     domain (e.g.        Sitemap line, and sitemap.xml <loc> use it, and the
 *     https://x.onrender.com)  noindex meta disappears (INDEXABLE = true)
 *
 * Consumers:
 *   - src/config.ts            (Vite replaces import.meta.env.VITE_SITE_URL
 *                               at build time — see vite.config.ts `define`),
 *                               used by src/routes/__root.tsx for the <head>
 *   - scripts/gen-seo-files.ts (reads process.env.SITE_URL directly, runs
 *                               before `vite build`, writes public/robots.txt
 *                               + public/sitemap.xml)
 *
 * Both read the same env var so a single `SITE_URL=... bun run build` produces
 * a fully consistent, indexable build. Trailing slashes are normalized away.
 */
export const DEFAULT_SITE_URL = "https://54c103f0e735bd325fe029a4af503fb4.ctonew.app";

export function normalizeSiteUrl(raw: string | undefined): string {
  const trimmed = (raw ?? "").trim().replace(/\/+$/, "");
  return trimmed || DEFAULT_SITE_URL;
}

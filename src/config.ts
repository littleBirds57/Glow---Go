import { DEFAULT_SITE_URL, normalizeSiteUrl } from "./site-url";

/**
 * Canonical origin for this build. Vite statically replaces
 * `import.meta.env.VITE_SITE_URL` at build time (see vite.config.ts `define`),
 * so this value is baked identically into the server AND client bundles — the
 * <head> stays consistent even during client-side navigation.
 *
 * INDEXABLE is false only when SITE_URL is unset (i.e. the default preview URL
 * is in use). The robots `noindex` meta is emitted exactly when !INDEXABLE, so
 * the live site is always fully indexable.
 */
export const SITE_URL = normalizeSiteUrl(import.meta.env.VITE_SITE_URL as string | undefined);

export const INDEXABLE = SITE_URL !== DEFAULT_SITE_URL;

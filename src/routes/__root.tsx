import { HeadContent, Outlet, Scripts, createRootRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";

import appCss from "~/styles/app.css?url";
import { INDEXABLE, SITE_URL } from "~/config";

/**
 * SEO handoff (§1, §3, §5) — implemented. The canonical origin comes from the
 * SITE_URL build-time env var (see src/site-url.ts + src/config.ts):
 *   - unset   → preview URL + `robots: noindex` (keeps the preview out of
 *               search results)
 *   - set     → live domain used for canonical / og:url / og:image / JSON-LD
 *               url, and noindex is dropped (INDEXABLE) — the live site is
 *               fully indexable.
 * public/robots.txt + public/sitemap.xml are regenerated from the same var by
 * scripts/gen-seo-files.ts during `bun run build`.
 */

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: "Glow & Go — Mobile Beauty",
  description: "Mobile beauty at your door: hair, makeup, brows, nails, and blowouts.",
  priceRange: "$45-$275",
  areaServed: "Camarillo and surrounding areas — up to 500 miles for events",
  url: SITE_URL,
  // No `sameAs` (social handles are proposed in channel-setup.md, not claimed)
  // and no `aggregateRating` (no real reviews exist) — real fields only.
  makesOffer: [
    { "@type": "Offer", name: "Blowout", price: "65", priceCurrency: "USD" },
    { "@type": "Offer", name: "Hair Styling", price: "85", priceCurrency: "USD" },
    { "@type": "Offer", name: "Makeup Application", price: "95", priceCurrency: "USD" },
    { "@type": "Offer", name: "Event Makeup", price: "125", priceCurrency: "USD" },
    { "@type": "Offer", name: "Brow Styling", price: "45", priceCurrency: "USD" },
    { "@type": "Offer", name: "Gel Manicure", price: "70", priceCurrency: "USD" },
    { "@type": "Offer", name: "Gel Pedicure", price: "85", priceCurrency: "USD" },
    { "@type": "Offer", name: "Blowout + Makeup", price: "150", priceCurrency: "USD" },
    { "@type": "Offer", name: "Date-Night Package", price: "175", priceCurrency: "USD" },
    { "@type": "Offer", name: "Girls' Night Package", price: "225", priceCurrency: "USD" },
    { "@type": "Offer", name: "Bridal Trial", price: "150", priceCurrency: "USD" },
    { "@type": "Offer", name: "Bridal Day-of", price: "225", priceCurrency: "USD" },
    { "@type": "Offer", name: "Full Glam Package", price: "275", priceCurrency: "USD" },
  ],
};

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        // SEO handoff §1: refined title (≈58 chars, brand at the end).
        title: "Mobile Beauty at Your Door — Hair, Makeup, Nails | Glow & Go",
      },
      {
        // SEO handoff §1: refined description (≈153 chars, honest starting prices).
        name: "description",
        content:
          "Mobile beauty delivered to you: blowouts, makeup, brows, and gel nails from $45. We come to your home, office, or venue. Book & pay online. Camarillo area.",
      },
      { name: "theme-color", content: "#251c17" },
      // noindex only while SITE_URL is unset (preview build); the live build
      // (SITE_URL set) ships no robots meta and is fully indexable.
      ...(INDEXABLE ? [] : [{ name: "robots" as const, content: "noindex" }]),
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Glow & Go — Mobile Beauty" },
      { property: "og:title", content: "Mobile Beauty at Your Door — Hair, Makeup, Nails | Glow & Go" },
      {
        property: "og:description",
        content:
          "Mobile beauty delivered to you: blowouts, makeup, brows, and gel nails from $45. We come to your home, office, or venue. Book & pay online. Camarillo area.",
      },
      { property: "og:url", content: `${SITE_URL}/` },
      // Stable public path: hero.jpg is copied to public/ (see /public/hero.jpg).
      { property: "og:image", content: `${SITE_URL}/hero.jpg` },
      {
        property: "og:image:alt",
        content: "A stylist applying the finishing touches to a client's makeup in a bright, stylish home",
      },
    ],
    links: [
      // SEO handoff §5: canonical — SITE_URL env var, baked at build time.
      { rel: "canonical", href: `${SITE_URL}/` },
      { rel: "stylesheet", href: appCss },
      {
        rel: "icon",
        href: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='24' fill='%23c47075'/%3E%3Ctext x='50' y='72' font-size='60' text-anchor='middle' fill='%23fbf7f1' font-family='Georgia,serif'%3EG%3C/text%3E%3C/svg%3E",
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&display=swap",
      },
    ],
    // SEO handoff §3: JSON-LD BeautySalon block (real fields only, no fake reviews).
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(JSON_LD),
      },
    ],
  }),
  notFoundComponent: () => <div>Page not found</div>,
  component: RootComponent,
});

function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  );
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

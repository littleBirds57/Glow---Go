import { createFileRoute } from "@tanstack/react-router";

import { sql } from "~/db";

const REQUIRED = ["name", "phone", "location"] as const;
const TEXT_FIELDS = ["name", "phone", "email", "service", "preferred_time", "location", "notes", "utm_source"] as const;
const MAX_LEN = 500;

/**
 * POST /api/inquiry — persists a booking inquiry.
 *
 * Works only once a database is connected (DATABASE_URL present). Until then it
 * returns 503 with { ok: false } so the form can show an honest error instead of
 * pretending the booking went through.
 *
 * Server route syntax for this TanStack Start version (1.168.x): the route's
 * `server.handlers` object handles raw HTTP requests.
 */
export const Route = createFileRoute("/api/inquiry")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (!process.env.DATABASE_URL) {
          return Response.json({ ok: false, error: "bookings_unavailable" }, { status: 503 });
        }

        let body: Record<string, unknown>;
        try {
          body = (await request.json()) as Record<string, unknown>;
        } catch {
          return Response.json({ ok: false, error: "invalid_json" }, { status: 400 });
        }

        // Coerce and trim every field; reject anything that isn't a string.
        const clean: Record<string, string> = {};
        for (const field of TEXT_FIELDS) {
          const value = body[field];
          if (typeof value !== "string") {
            if (field === "notes" || field === "email" || field === "service" || field === "preferred_time") {
              clean[field] = "";
              continue;
            }
            return Response.json({ ok: false, error: "invalid_field", field }, { status: 400 });
          }
          clean[field] = value.trim().slice(0, MAX_LEN);
        }

        for (const field of REQUIRED) {
          if (!clean[field]) {
            return Response.json({ ok: false, error: "missing_field", field }, { status: 400 });
          }
        }

        try {
          const db = sql();

          await db`
            create table if not exists inquiries (
              id serial primary key,
              name text,
              phone text,
              email text,
              service text,
              preferred_time text,
              location text,
              notes text,
              utm_source text,
              created_at timestamptz default now()
            )
          `;

          // Add the column to tables created before utm_source existed (no-op if present).
          await db`
            alter table inquiries add column if not exists utm_source text
          `;

          await db`
            insert into inquiries (name, phone, email, service, preferred_time, location, notes, utm_source)
            values (${clean.name}, ${clean.phone}, ${clean.email}, ${clean.service}, ${clean.preferred_time}, ${clean.location}, ${clean.notes}, ${clean.utm_source})
          `;

          return Response.json({ ok: true }, { status: 200 });
        } catch {
          return Response.json({ ok: false, error: "server_error" }, { status: 500 });
        }
      },
      // Only POST is supported — anything else gets an explicit 405.
      GET: () => Response.json({ ok: false, error: "method_not_allowed" }, { status: 405 }),
    },
  },
});

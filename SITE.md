# Your site

This is the team's website. It's a [TanStack Start](https://tanstack.com/start)
app (React + Vite + Tailwind), served on **port 3000**. It starts life as a simple
"coming soon" placeholder (the headline reads the business name from `site.json` at
request time), but it's a real full-stack framework — build it out into the real
site and grow it into a dynamic app without changing hosting or starting a second
server.

## Layout

```
src/
  routes/
    __root.tsx     # the HTML shell: <head>, fonts, global layout
    index.tsx      # the landing page ("/")
  styles/app.css   # Tailwind entrypoint + base styles
vite.config.ts     # serves on 0.0.0.0:3000
```

Add a page by creating a new file under `src/routes/` — e.g. `about.tsx` becomes
`/about`. Files are routes; the router is generated automatically.

## Serving and shipping

How this site is served and how changes go live **depends on the team's setup**:
your system prompt's **Website** section is the authority — follow it, not this
file. The `package.json` scripts (`publish`, `go-live`) exist for setups whose
Website section tells you to run them; don't run them otherwise. Server logs live
in `.run/`.

## Deploying to Render (this owner's live host)

Render replaces Vercel for going live (the owner cannot use Vercel). The path
is fully prepared and verified locally — see **`/home/team/shared/render-runbook.md`**
for the exact commands to run once `RENDER_API_KEY` arrives. In brief:

- `render.yaml` (Blueprint, Docker runtime) + `Dockerfile` + `deploy-render.sh`
  define the deploy; `serve.ts` honors Render's `$PORT` when `RENDER_SERVICE_ID`
  is present and stays pinned to 3000 locally.
- `SITE_URL` is a **build-time** env var (default: the preview URL). When it is
  set to the live domain, `__root.tsx` emits the live canonical/og/JSON-LD and
  **drops the robots noindex meta**, and `scripts/gen-seo-files.ts` rewrites
  `public/robots.txt` + `public/sitemap.xml` to the live domain. `DATABASE_URL`
  is passed through as a service env var so `/api/inquiry` keeps working.
- First deploy creates the service and reveals `https://<name>.onrender.com`;
  then set `SITE_URL` to that URL (plus `DATABASE_URL`) and re-deploy. Future
  changes: git push → auto-deploy. Free tier sleeps after ~15 min idle.

## Making it dynamic

The site is static today, but adding backend behavior is one file away — no second
process, no extra port, all served on the same port 3000:

- **Server function** — call server-only code (DB, secrets, fetch) directly from a
  component:

  ```tsx
  import { createServerFn } from "@tanstack/react-start";

  const getMessage = createServerFn().handler(async () => {
    return { message: "Hello from the server" };
  });
  ```

- **API route** — add `src/routes/api/<name>.ts` for a REST endpoint.

## Adding a database

When the site needs to store data (form submissions, content, accounts), connect a
database rather than writing to files:

1. Call `discover_tools` for a database (e.g. "serverless Postgres with a free
   tier"). The owner connects it (Neon) from the card, which provides `DATABASE_URL`.
2. Query it from server-only code with the built-in helper — never from the client:

   ```tsx
   import { createServerFn } from "@tanstack/react-start";
   import { sql } from "~/db";

   const getPosts = createServerFn().handler(async () => {
     const rows = await sql()`select id, title, created_at from posts`;
     // Coerce non-primitive columns before returning — timestamps come back as JS
     // Dates, which React will not render:
     return rows.map((r) => ({ ...r, created_at: String(r.created_at) }));
   });
   ```

`DATABASE_URL` is injected into this sandbox automatically once connected, and it's
passed to the live host by `bun run go-live` — so the same code works in the preview
and in production. If you connect the database _after_ going live, re-run
`bun run go-live` so production picks up `DATABASE_URL`. One database serves both the
preview and the live site.

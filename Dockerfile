# Render web-service image for the Glow & Go site.
#
# serve.ts uses Bun runtime APIs (Bun.serve / Bun.file / Bun.$), so the
# container runs on the official Bun image rather than Render's native Node
# runtime — this is why the service uses `runtime: docker`.
#
# SITE_URL is a BUILD-time env var (see src/site-url.ts): set it on the Render
# service's env vars (they are available to builds) so canonical / og:url /
# JSON-LD url, robots.txt, and sitemap.xml all use the live domain. Unset →
# preview URL + noindex (safe default for the very first deploy).
#
# serve.ts honors Render's $PORT (default 10000) when RENDER_SERVICE_ID is set,
# so the container listens where Render expects it. Health check: / (200).

FROM oven/bun:1.2-alpine

WORKDIR /app

# Install deps first (layer-cached: only re-runs when package.json/bun.lock
# change). --frozen-lockfile keeps the image build reproducible.
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

COPY . .

# Generates public/robots.txt + public/sitemap.xml from SITE_URL, then builds
# the SSR bundle (dist/server) and static client assets (dist/client).
RUN bun run build

ENV NODE_ENV=production

# Render's default $PORT; harmless locally (serve.ts only honors it on Render).
EXPOSE 10000

CMD ["bun", "run", "start"]

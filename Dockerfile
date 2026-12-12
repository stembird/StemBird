# ============================================================
# StemBird background worker image
# Runs scheduled scraping and social automation separately from
# the public Next.js application.
# ============================================================

FROM node:20-slim

WORKDIR /app

ENV NEXT_TELEMETRY_DISABLED=1
# Scraping keeps PDFs, cheerio DOMs and canvas bitmaps in memory. Cap the V8
# heap so a runaway batch throws "heap out of memory" in this container instead
# of OOM-killing the web container next to it.
ENV NODE_OPTIONS=--max-old-space-size=1536

# Install all deps first (better layer caching).
# npm ci installs devDependencies too (tsx is required at runtime
# to execute the TypeScript worker sources).
COPY package.json package-lock.json ./
RUN npm ci

# Copy the whole repo — the worker imports shared code from src/lib/.
COPY . .

# Default: run the node-cron scheduler (discover + process).
# On Railway you can override the start command per service, e.g.:
#   - "npm run worker:discover"  (one-shot discover)
#   - "npm run worker:process"   (one-shot process batch)
CMD ["npm", "run", "worker:start"]

# Architecture

React renders the shell. The Cloudflare Vite plugin runs the assets and Hono Worker under one local origin and bundles both for a single Cloudflare Worker deployment. Requests to `/api` and `/api/*` run the Worker. Other paths are handled by static assets and the SPA fallback.

`GET /api/demo-status` reads one seeded record from the typed `DB` binding using a prepared statement. Results are uncached. Migration SQL is versioned under `migrations/`. Test writes use isolated D1 storage. The production binding uses a separately approved UUID and migrations target it explicitly.

Record new user journeys, state and data flows here as the project evolves.

[Cloudflare React SPA with API](https://developers.cloudflare.com/workers/vite-plugin/tutorial/) · [D1 local development](https://developers.cloudflare.com/d1/best-practices/local-development/) · [Workers Vitest integration](https://developers.cloudflare.com/workers/testing/vitest-integration/)

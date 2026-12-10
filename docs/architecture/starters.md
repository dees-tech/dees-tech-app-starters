# Starter architectures

## A — Standalone web app

The browser loads React and CSS built by Vite. Locally use Vite's dev server. For release, Wrangler uploads `dist/` using an assets-only Workers configuration. The minimal shell needs no Worker entry point, API, routing library or database. If a project adds client routes later, configure the documented SPA fallback and verify direct navigation. Use Vitest for small logic checks.

When an application needs browser persistence, use localStorage for small serialized values or IndexedDB for larger structured records. Treat storage as scoped to browser profile and origin. Plan for quota errors, private browsing, clear-site-data, and data loss after origin changes. Cross-device sync, backup and account isolation require separate requirements. Keep sensitive or real participant data out of workshop demos. [Cloudflare Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/) · [Vite](https://vite.dev/guide/)

## B — Full-stack web app

One Cloudflare Worker deploys the React frontend as static assets and serves a Hono API on the same origin. The browser calls relative `/api/` URLs. The Cloudflare Vite plugin provides local workerd integration and produces the assets and Worker bundle. Reserve `/api` and `/api/*` for the Worker so missing API routes return JSON errors rather than the SPA fallback. Use the documented routing rules and verify direct navigation, ordinary fetches and missing API routes.

Hono receives a typed `DB` D1 binding and queries using prepared statements with bound values. Store ordered SQL migrations with the starter. Use one seeded synthetic smoke row, surfaced by a read-only API and a minimal browser status panel. Validate writes and reads in isolated local tests. During authorized remote validation an operator can update the synthetic value while two clients verify the result. This demonstrates shared persistence without a publicly writable demo API. Use the current Cloudflare Workers Vitest integration for binding tests if the pinned versions are compatible. [Cloudflare React SPA with API](https://developers.cloudflare.com/workers/vite-plugin/tutorial/) · [Static asset routing](https://developers.cloudflare.com/workers/static-assets/routing/single-page-application/) · [Hono Workers guide](https://hono.dev/docs/getting-started/cloudflare-workers) · [Workers Vitest integration](https://developers.cloudflare.com/workers/testing/vitest-integration/)

The starter pins the latest Wrangler-compatible 1.x Cloudflare Vite plugin checked at implementation. Version 2 uses a different configuration and deployment CLI. Re-evaluate the pin if the deployment approach changes. [Cloudflare Vite plugin migration guidance](https://developers.cloudflare.com/workers/vite-plugin/existing-worker/)

## Repository structure

```text
dees-tech-app-starters/
├── README.md
├── AGENTS.md
├── docs/{specification,architecture,delivery,validation}/
├── starters/
│   ├── standalone-web-app/
│   └── fullstack-web-app/
└── .github/
```

Each starter has its own package and lockfile, Node version, Vite and Wrangler configuration, app source, tests and AI context documents. Starter B adds Worker source and SQL migrations. Shared conventions are documented at repository level. Each kit runs when copied out of this repository without parent dependencies or workspace commands. Add repository CI at C-G3 and keep optional remote deployment gated.

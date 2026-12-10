# Architecture

React renders into the root element in `index.html`. Vite serves development files and bundles production assets into `dist/`. Wrangler serves that directory with Workers Static Assets. Requests need no application Worker code or database. The starter has one entry URL. If you add client-side routes, configure and test the Cloudflare SPA fallback.

Record new components, state and data flow here as requirements evolve. Record any browser storage choice, failure handling and origin assumptions.

[Cloudflare Static Assets](https://developers.cloudflare.com/workers/static-assets/) · [Vite](https://vite.dev/guide/) · [Vitest](https://vitest.dev/guide/)

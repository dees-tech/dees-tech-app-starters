# Full-stack web app starter

A React and Hono starter with a same-origin API and Cloudflare D1. Copy this directory into your own project. Define your first user journey in the [product specification](docs/product-specification.md) and use [AGENTS.md](AGENTS.md) when working with a coding agent.

## Run locally

Use Node 24 LTS. Node 24.23.0 is pinned in `.nvmrc`.

```sh
npm install
npm run db:migrate:local
npm run dev
```

Open the address printed by Vite. The database connection panel should display **Your app is connected to its database.** The migration and Vite both use the default local D1 storage in `.wrangler/`. A new copy needs its own local migration. Keep that directory out of Git.

```sh
npm run test
npm run build
npm run preview
```

Tests apply the same migration to isolated local D1 storage. The build generates Worker binding types and bundles the frontend and API. Run `npm run types` after changing bindings. Use `npm ci` for an install from the checked-in lockfile.

## Deploy after approval

1. Confirm the account, Worker name, D1 name and public destination. If using the supplied production configuration, enable the approved account's `workers.dev` subdomain.
2. Authenticate with `npx wrangler login`, then check the account with `npx wrangler whoami`. Leave credentials outside the repository.
3. Provision the approved D1 database with `npx wrangler d1 create <approved-name>`. In `wrangler.json`, set `env.production.name` to the approved Worker name and replace the production `DB` entry's database name and UUID with the values returned by Wrangler. Leave the top-level binding for local development.
4. Review pending migrations with `npx wrangler d1 migrations list DB --remote --env production --config wrangler.json`. Then apply them with `npm run db:migrate:remote` after confirming the target.
5. Run `npm run deploy -- --dry-run` to package the production configuration, then `npm run deploy` after approval. The deploy script builds with the production environment and uses Wrangler's generated configuration.
6. Verify the HTTPS URL, the same-origin `/api/demo-status` route and the synthetic status on two devices. For the persistence rehearsal, an authorized operator can change the fixture through D1, then reload both devices. There is no public write endpoint.

For optional GitHub deployment, run credential-free install, test and build checks on pull requests. Use a protected environment for deployment and configure the approved account ID and a scoped token through GitHub configuration and secrets. Apply remote migrations in a separate reviewed operation. [Cloudflare GitHub Actions](https://developers.cloudflare.com/workers/ci-cd/external-cicd/github-actions/) · [Wrangler D1 commands](https://developers.cloudflare.com/workers/wrangler/commands/d1/)

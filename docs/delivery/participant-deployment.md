# Participant setup and deployment

## Prerequisites

Install Node.js 24 LTS. The workshop baseline was Node 24.23.0 and npm 11.20.0 on macOS arm64. Use a terminal and a modern browser. The first npm install needs internet access. Git and a GitHub login are optional when you download a release ZIP. A Cloudflare account is needed only for public deployment.

Extract one starter ZIP and run the commands below from the folder containing `package.json`. Use the [quickstart](quickstart.md) to choose a kit.

## Local development

Install once per checkout and rerun after dependency changes. Use the lockfile for reproducible checks.

```sh
node --version
npm install
```

Full-stack only, apply local migrations once per fresh checkout and whenever new migration files are added.

```sh
npm run db:migrate:local
```

Run these as you develop. Stop the dev server with Ctrl+C before using the same terminal for other commands.

```sh
npm run dev
npm run test
npm run build
```

Open the URL printed by Vite. Full-stack displays **Your app is connected to its database.** For a clean locked install, run `npm ci`. To rehearse the production build locally after building, use `npx wrangler dev --ip 127.0.0.1` for standalone or `npm run preview` for full-stack.

## One-time Cloudflare setup

1. Create or sign in to a Cloudflare account and verify your email. Enable the account's `workers.dev` subdomain for a public demo URL. Run `npx wrangler login` and complete the browser prompt, then run `npx wrangler whoami` to confirm the intended account. Repeat login if the session expires. [Cloudflare signup](https://developers.cloudflare.com/fundamentals/account/create-account/) · [workers.dev](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/)
2. Choose a distinct Worker name in your Cloudflare account. For standalone, change `name` in `wrangler.jsonc`. For full-stack, change `env.production.name` in `wrangler.json`.
3. For full-stack only, create your own D1 database using the command below. Replace `your-workshop-db` with your chosen name. Copy the resulting name and UUID into the production `DB` entry in `wrangler.json`. Leave the top-level local binding as supplied. If you belong to multiple accounts, pin the intended account before running remote commands. [Wrangler profiles and account selection](https://developers.cloudflare.com/workers/wrangler/profiles/) · [D1 command reference](https://developers.cloudflare.com/workers/wrangler/commands/d1/)

```sh
npx wrangler login
npx wrangler whoami
# Full-stack only
npx wrangler d1 create your-workshop-db
```

Keep credentials outside Git. Confirm public deployment with the project owner. For team accounts, make sure the operator has permissions for the Worker and D1 as applicable.

## Each deployment

Run `npm run test` and `npm run build`. For full-stack, review pending remote migrations and apply them to the approved database during a release that requires them.

```sh
# Full-stack only
npx wrangler d1 migrations list DB --remote --env production --config wrangler.json
npm run db:migrate:remote
```

For either starter, run the dry run before deploying. The full-stack dry run needs a completed production binding. A dry run checks packaging locally. Account permissions and live behavior are checked during authorized deployment and verification.

```sh
npm run deploy -- --dry-run
npm run deploy
```

Open the HTTPS URL Wrangler prints in a fresh browser and reload. For the full-stack starter, open the same URL with `/api/demo-status` appended and confirm its JSON message matches the shell. If you have curl, replace the example origin in these checks with your deployment's actual origin.

```sh
curl -fsS https://your-worker.your-subdomain.workers.dev/
# Full-stack only
curl -fsS https://your-worker.your-subdomain.workers.dev/api/demo-status
```

## Limits and manual steps

- Cloudflare Workers Free documents 100,000 Worker requests per day and 10 ms CPU per invocation. D1 Free documents 10 databases, 5 GB total storage, five million rows read and 100,000 rows written per day. Quotas are shared by the account. These were checked for the release on 10 December 2026. Check the provider's current limits before deploying. [Workers limits](https://developers.cloudflare.com/workers/platform/limits/) · [D1 limits](https://developers.cloudflare.com/d1/platform/limits/) · [D1 pricing](https://developers.cloudflare.com/d1/platform/pricing/)
- Standalone has no backend or built-in persistence. Browser storage you add is per profile and origin. Full-stack has a read-only demo endpoint and uses local D1 by default. Production D1 must be provisioned and migrated explicitly. The demos contain synthetic data and no application authentication.
- Account signup, email verification, interactive login, name selection and configuring the production binding are operator steps. Windows browser behavior has not been independently rehearsed. Keep builds and demos local when public deployment is unavailable.

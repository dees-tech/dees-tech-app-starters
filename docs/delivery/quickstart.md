# Workshop participant quickstart

## Choose a starter

Download a ZIP from the [first workshop release](https://github.com/dees-tech/dees-tech-app-starters/releases/tag/v0.1.0), or copy one starter directory into a new project. Open a terminal in that directory, where its `package.json` lives. Both kits use Node.js 24 LTS and were tested with 24.23.0. Run `node --version` to check your version.

- **Standalone** works for a single user's browser. Run `npm install` and `npm run dev`. [Standalone README](../../starters/standalone-web-app/README.md)
- **Full-stack** adds a server API and shared data. Run `npm install`, `npm run db:migrate:local` and `npm run dev`. The database status should read **Your app is connected to its database.** [Full-stack README](../../starters/fullstack-web-app/README.md)

Open the local URL printed in the terminal. Local development and testing require no Cloudflare login. Give your coding agent the kit's `AGENTS.md`, write your first user journey in `docs/product-specification.md`, and use `npm run test` and `npm run build` to validate each increment.

## Set up your own Cloudflare access

1. Create a Cloudflare account or sign in to an existing account and verify your email. Pick an account you control or one your team has authorized. If you want a workshop demo URL, configure the account's `workers.dev` subdomain in Workers & Pages. [Account creation](https://developers.cloudflare.com/fundamentals/account/create-account/) · [workers.dev setup](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/)
2. From the starter directory, run `npx wrangler login`. Sign in in the browser and authorize Wrangler. Run `npx wrangler whoami` and confirm the intended account. If your login can access multiple accounts, set the intended account ID in your local environment with `CLOUDFLARE_ACCOUNT_ID` before running remote commands. [Wrangler login](https://developers.cloudflare.com/workers/wrangler/commands/general/#login) · [Account selection](https://developers.cloudflare.com/workers/wrangler/profiles/)
3. For a team, nominate a deployment operator. A Cloudflare account administrator can invite teammates and grant the access they need. Editors on an existing Worker can deploy updates. Creating a Worker and managing a D1 database require permissions for those products. Each person signs in with their own account. [Invite teammates](https://developers.cloudflare.com/fundamentals/manage-members/manage/) · [Workers permissions](https://developers.cloudflare.com/workers/authorization/workers/)
4. Follow the **Deploy after approval** section in your starter README. Standalone uses an approved Worker name. Full-stack also requires an approved D1 database name and UUID in the production binding and an explicit remote migration. Wrangler prints the HTTPS URL after deployment. Visitors can open a public demo URL without a Cloudflare account.

## If a step fails

- **The app does not start.** Run `node --version`, confirm you're beside the starter's `package.json`, and check the URL printed by Vite. For a fresh copy with a lockfile, `npm ci` reproduces the locked installation.
- **The full-stack app reports a database error.** Run `npm run db:migrate:local` from the full-stack folder, then reload. The local migration and Vite need to use the same starter directory. You can rerun the migration safely.
- **Wrangler shows the wrong account or insufficient permissions.** Stop before deploying. Confirm the account with `npx wrangler whoami` and check the account or team grants.
- **The remote full-stack command reports incomplete config.** Fill in the intended `env.production.name` and production `DB` name and UUID. Leave the top-level local binding as supplied.
- **Remote setup is unavailable.** Demonstrate using the local Vite URL. Capture the revision, expected behavior and what you verified in the starter's test results.

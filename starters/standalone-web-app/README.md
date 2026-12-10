# Standalone web app starter

A small React, TypeScript and Vite starting point for a single-user browser app. Copy this directory into your own project. Start with [the product specification](docs/product-specification.md) and use [AGENTS.md](AGENTS.md) when working with a coding agent.

## Run locally

Use Node.js 24 LTS (24.23.0 was verified, and `nvm use` selects it if you use nvm).

```sh
npm install
npm run dev
```

Open the address printed by Vite. Edit `src/App.tsx` and `src/styles.css` to replace the starter shell.

```sh
npm run test
npm run build
npx wrangler dev --ip 127.0.0.1
```

The last command serves the built `dist/` assets locally through Wrangler. Run `npm ci` instead of `npm install` when reproducing the checked-in dependency set.

## Browser storage

Add persistence once your requirements call for it. Use localStorage for small string values or IndexedDB for larger structured data. Data is scoped to the current browser profile and site origin. It does not sync across devices. Clearing site data, changing origins, quota errors or private browsing can affect retention. Plan for write errors, migrations and any export or backup needs. Use synthetic data in demonstrations.

## Deploy after approval

1. Confirm the Cloudflare account, Worker name and public destination. Set the approved name in `wrangler.jsonc`. Enable your account's `workers.dev` subdomain if that is the approved destination.
2. Run `npx wrangler login` and check the selected account with `npx wrangler whoami`. Keep credentials outside Git.
3. Run `npm run test`, `npm run build` and `npx wrangler deploy --dry-run`.
4. Run `npm run deploy` after approval. Open the reported HTTPS URL, reload the page and record the result in [test results](docs/test-results.md).

For optional GitHub deployment, use this directory as the working directory. Run `npm ci`, test and build in a credential-free PR job. Put `npm run deploy` in a separate approved environment job with an account-scoped Workers token in GitHub secrets and the approved account ID as configuration. [Cloudflare GitHub Actions](https://developers.cloudflare.com/workers/ci-cd/external-cicd/github-actions/)

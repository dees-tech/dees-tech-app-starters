# Product and developer experience

Workshop participants start with a responsive shell and turn an approved problem into working software using the BUILD framework. Starter A is for one user's browser. Starter B is for server-side logic or multi-device shared data. Both ship independently with strict TypeScript, a lockfile, a small test suite and project-local Wrangler. Use neutral styling, semantic controls and accessible focus and status messages. Keep the shell free of business logic, sample customer data, analytics, AI integrations and mandatory third-party services.

## Command contract

Run commands from the selected starter directory. Pin a compatible Node LTS patch and dependency versions during implementation. Use `npm ci` for reproducible validation after the lockfile is present.

- `npm install` installs the project.
- `npm run dev` starts local development. Starter B uses local D1 and needs a one-time `npm run db:migrate:local` on a fresh local database.
- `npm run test` runs Vitest once and exits. Tests use local or isolated storage.
- `npm run build` type-checks and bundles for production without Cloudflare credentials.
- `npm run deploy` builds and deploys through Wrangler after account setup and authorization. Starter B requires a preconfigured remote binding and separately migrated database. Fail before uploading when the target or database configuration is incomplete.
- Starter B additionally documents provisioning and exposes `db:migrate:local` and `db:migrate:remote`. Remote migration is a deliberate operator step.

## AI coding context

Each starter contains its own README, AGENTS.md, and four lightweight documents under `docs/`.

- `product-specification.md` captures the problem, user journey, in-scope requirements and delayed decisions.
- `acceptance-criteria.md` turns the expected behavior into observable scenarios.
- `architecture.md` records the current data and request flows, constraints and deployment target.
- `test-results.md` records the revision, commands, runtime, observed results and open checks.

Align the prompts and implementation process to **Begin with the problem**, **Understand and define requirements**, **Implement incrementally**, **Learn and validate**, and **Deliver and demonstrate**. Scope application work to the participant's approved product specification.

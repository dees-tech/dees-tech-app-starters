# Test results

## C-G2 validation — 9 December 2026

Validated the C-G2 implementation on macOS arm64 with Node 24.23.0, npm 11.20.0, Wrangler 4.172.1 and Cloudflare Vite plugin 1.72.1. The plugin is pinned to the Wrangler-compatible 1.x line.

- `npm install` succeeded. In a separate clean copy, `npm ci`, all four Workers Vitest tests and the production-profile build passed. Tests applied the migration to isolated D1, read the seed, verified an updated row, and checked JSON 404 and unavailable responses.
- `npm run db:migrate:local` applied the migration on a new local database. A second execution reported no pending migrations.
- Chromium exercised `npm run dev` and `npm run preview` at 375 px and 1440 px. Both served the React shell and rendered the database message returned by the same-origin Hono API. The browser reached the main region with the keyboard skip link, and the mobile layout had no horizontal overflow.
- A local CLI update appeared in both browser contexts after restarting development and when previewing the build. The seed value was restored after validation. Direct API navigation returned JSON 404 where expected, and a simulated API failure rendered the error status in the shell.
- `npm run build` generated Wrangler binding types, passed strict TypeScript and bundled the Worker and assets. A local dry run passed. In the clean copy, `npm run deploy -- --dry-run` packaged the intended production Worker and synthetic D1 UUID. The checked-in placeholders blocked both the production deploy script and the remote migration script before either invoked Wrangler.
- `npm audit --audit-level=low` reported zero known vulnerabilities. npm reported a transitive deprecation and install-script advisories. The local runtime checks passed.
- Remote D1 provisioning and migration, public HTTPS deployment, two physical devices over the public URL and other operating systems remain unverified.

## Record future changes

Record the revision, environment, commands, observations and outstanding checks. Use synthetic data in all demonstration evidence.

## DS-001 Phase 4.2 local review

Base `dafe602` plus the local neutral foundations update. Node 24.24.0, isolated offline lockfile install, local D1 migrations, 4 tests passed and build passed. Chromium checked the skip link and widths of 320, 360 and 1280 CSS pixels. Loaded the database-ready message from local D1. Only synthetic data was used. Physical-device, screen-reader and hosted checks remain pending.

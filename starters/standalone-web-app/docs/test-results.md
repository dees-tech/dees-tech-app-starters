# Test results

## C-G1 validation — 9 December 2026

Validated the standalone starter in the C-G1 implementation commit on macOS arm64 with Node 24.23.0 and npm 11.20.0.

- `npm install` succeeded. A separate copy containing neither installed modules nor build output passed `npm ci`, `npm run test` and `npm run build` outside the repository.
- `npm run test` passed both Vitest shell tests. `npm run build` passed strict TypeScript checking and emitted the HTML, JavaScript and CSS.
- Headless Chromium exercised both `npm run dev` and local `wrangler dev` against the production build at 375 px and 1440 px. Each run loaded and reloaded the page, focused the main region through the keyboard skip link, showed no horizontal overflow and recorded no page errors or failed asset responses.
- `npx wrangler deploy --dry-run` completed and reported no bindings. `npm audit --audit-level=low` reported zero known vulnerabilities. npm reported a transitive deprecation warning and install-script advisories, and the local runtime checks passed.
- Public deployment, the production HTTPS URL and other operating systems remain unverified. The shell currently stores no browser data.

## Record future changes

Record the date, tested revision, commands, browser or runtime, observed behavior and remaining checks. Use synthetic data and link evidence where useful.

# Acceptance and evidence

## Local acceptance at C-G1 through C-G3

- **Both.** In a clean copy of each starter directory, install successfully with the pinned Node/npm toolchain. Run dev, test and build from that directory with no Cloudflare credentials. Capture the revision, platform, commands, exit codes and a real browser check of the shell at narrow and wide viewports. Review the instructions, agent documents, lockfiles, tracked files and output for secrets, unnecessary infrastructure and prebuilt business features.
- **Standalone.** The built assets boot locally via Wrangler and the dry run packages only the intended assets. Document storage limits and test failure handling if persistence is included. Verify primary navigation and a reload.
- **Full-stack.** A fresh local D1 database accepts the migration twice with no duplicate effects. The frontend calls the same-origin API and renders the seeded D1 result. Verify API error handling and verify read/write/persistence with an isolated fixture. Stop and restart local dev and confirm the expected local state. Validate a production build and dry run against the intended config without provisioning anything.
- **Evidence standard.** Record exact commands and outcomes in each starter's test results. Record any unverified platform or remote path explicitly.

## Authorized acceptance at C-G4 and C-G5

- **Standalone.** The approved public HTTPS URL serves the application and assets.
- **Full-stack.** The same public HTTPS URL serves the app and API. The intended remote D1 migration is applied. Change a synthetic value using the approved operator path, then read the new value on two independent devices or browser profiles. Confirm the fixture exposes no public write route. Record revision, deployment URL, migration and results.
- **Publication.** Confirm rights and public repository or template visibility. Verify installation from the published revision, and verify each approved workshop hub link and setup instructions.

C-G0 verifies specifications and source references. Runtime, remote and publication evidence belongs to the corresponding later gates.

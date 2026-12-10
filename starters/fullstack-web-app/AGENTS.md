# Agent instructions

Use the approved [product specification](docs/product-specification.md) and [acceptance criteria](docs/acceptance-criteria.md) as the source of truth. Keep the starter independently runnable.

- **Begin with the problem.** Identify the user and outcome.
- **Understand and define requirements.** Confirm the workflow, data and acceptance checks.
- **Implement incrementally.** Make small, recoverable changes. Keep the browser and Worker on the same origin and store schema changes as ordered SQL migrations.
- **Learn and validate.** Run local migrations, tests and the build. Exercise the browser-to-API-to-D1 path and record results from actual checks.
- **Deliver and demonstrate.** Use synthetic data and report the verified revision and remaining checks.

Keep credentials and Wrangler state outside source control. Use local D1 for development and isolated storage for tests. Obtain explicit approval before public deployment, remote migration or creating any billable resources.

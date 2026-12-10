# Acceptance criteria

- A clean copy installs, migrates its local D1 database, runs the app, passes its tests and builds without Cloudflare credentials.
- The browser shell displays the seeded status, shows readable feedback if the API fails and can be navigated by keyboard.
- Local requests to the API return the expected JSON from D1. Unknown API routes and unsupported writes return a JSON 404.
- The built app can be packaged as one Worker plus static assets. Its production scripts require an explicit remote binding and Worker name.
- After authorization, two devices see the same updated synthetic status at the approved HTTPS URL.

For additional requirements, record the starting state, user action and expected outcome. Record evidence in [test results](test-results.md).

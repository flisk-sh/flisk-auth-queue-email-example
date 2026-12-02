# Contributing to flisk-auth-queue-email-example

## Set up and verify

Install Bun, Docker, Tilt and the Flisk CLI. Run `bun install --frozen-lockfile`, `bun run flisk:project`, then `bun run flisk:dry-run`. Run `bun run flisk:up`, open the web app at http://app.flisk-auth-queue-email-example.localhost/reports/, sign in as `alice` / `alice-pass`, click **Email me a usage report**, and check that Mailpit (http://localhost:8025) holds the email. Tick **Crash the worker on the first attempt** to see the report retry once and still send one email. Stop with `flisk down`.

The root package has no test script, so run the unit tests per service:

```bash
bun install
cd services/identity/auth-emulator && bunx vitest run
cd ../../reports/reports-api && bunx vitest run
cd ../report-worker && bunx vitest run
cd ../web && bunx vitest run && bun run build
```

## Submit a change

Fork the repository and create a branch from the default branch. Keep the change focused. Use a short commit subject such as `docs: clarify local setup` and sign off with `git commit -s`.

Open a pull request against the default branch. Explain what changed, link the issue, and list the checks you ran.

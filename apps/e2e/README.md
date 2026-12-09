# @anacrusis/e2e

End-to-end tests: [Playwright](https://playwright.dev) driving the app in Chromium.

## Running

`pnpm e2e` from the repository root. It installs Chromium if it is missing, then Playwright starts
the API on port 3100 and the app on 5273 itself, so the suite runs beside `pnpm dev` on 3000
and 5173. It never reuses a server already on its ports. To watch tests run,
`pnpm --filter @anacrusis/e2e exec playwright test --ui`.

A failed test is examined through its trace, kept in `test-results`.

Tests confirm an account and reset a password the way a user would, through the emailed link: the
API sends to the suite's own Mailpit, and `support/inbox.ts` finds the link there.

---
name: auditorx-nextjs-testing
description: Design, write or debug Next.js App Router regression tests, browser flows and flaky test scenarios. Use for test-focused requests.
---

# Next.js Testing

Start from the observable contract and the failure that should turn the test red. Inspect the nearest runner config, scripts and similar test. Respect plan-only requests. Keep test-only edits out of product code and use disposable data.

- Choose the cheapest layer that exercises the risk. Use a real browser for navigation, hydration and form behavior. Check server outcomes separately when hiding a control cannot prove correctness.
- For races, hold the first response, complete the newer action, release the old response and wait for its processing before the final assertion. Cover stale failures where relevant. Avoid sleeps and assertions that can pass before the event.
- For retries, distinguish rejected writes from committed writes with a lost response. Assert the persisted result and request count or identity as appropriate. Isolate accounts and reset interceptors.

Run the narrow test when possible. Use a known failing fixture or a reversible mutation in an isolated copy to show sensitivity when practical. Report the command, observed result and any unverified red or green step. Never weaken a test to make it pass.

Use supplied context first. Keep code local and skip MCP scans. Apply public 1.0.0 rules relevant to the task. Consult [standards](references/engineering-standards.md) only for needed sections or [profile](references/public-profile.json) for exact rule text.

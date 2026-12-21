# Development roadmap

Build and review one working vertical slice at a time.

| Phase | Deliverables | Definition of done |
| --- | --- | --- |
| 0 Foundation | README, SRS, architecture, ER plan, tests, CI | Planning reviewed; initial tests pass. |
| 1 Identity and app shell | Landing page, role-based onboarding, auth, responsive navigation, database setup | User can sign in; authorization verified. |
| 2 Core allowance and ledger | Simulated mandate, schedule configuration, idempotent execution, wallet balance | A scheduled credit is posted exactly once with balanced ledger entries. |
| 3 Payment ecosystem | Peer transfers, sandbox QR scanner/generator, merchant portal, refund flow | Payment and refund test cases pass, including concurrency and failures. |
| 4 Smart money management | Vaults, budgets, savings goals, emergency reserves | Money is not double-counted; goals and budgets reflect transactions. |
| 5 Flagship innovations | FutureSight, Guardian, Digital Twin, Time Machine, goal impact | Predictions are read-only; warnings show concrete impact and assumptions. |
| 6 Financial Autopilot | Rule builder, automatic savings, notifications, adaptive allowances | Rules are configurable, idempotent and have execution history. |
| 7 Connected ecosystem | Family Hub, group wallets, Campus Mode | Consent and member/merchant permissions tested. |
| 8 Intelligence and analytics | Copilot on authorized summaries, spending analysis, anomaly alerts, gamification | Explanations grounded in records; no autonomous AI payments. |
| 9 Release and evaluation | Security review, integration/E2E tests, accessibility, diagrams, deployment and demo | Documented setup, repeatable academic sandbox demo and known limitations. |

## Suggested first sprint

- Team agrees on scope and creates issue backlog.
- Set up app shell, responsive design, PostgreSQL migrations and local development.
- Implement a user account and a single simulated wallet.
- Deliver the first credit/debit workflow end to end.
- Review with teammates and demo before expanding scope.

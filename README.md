# PocketPilot

**Your Personal Financial Autopilot**

Don't just track your money. Pilot it.

PocketPilot is a student software engineering project that separates everyday spending money from other funds through scheduled allowances. It adds pre-payment budgeting, financial simulations, and configurable money-management automation.

> **Academic sandbox:** All balances, mandates, transfers, merchant QR payments, and refunds are simulated. This project does not connect to a real bank or move real money.

## The problem

Traditional expense tracking is often retrospective. A student or salaried user may unintentionally spend money reserved for essential expenses or future goals. PocketPilot aims to make those trade-offs visible before a purchase and keep daily spending within a configurable allowance.

## Planned capabilities

| Core platform | Differentiating features |
| --- | --- |
| User, parent, merchant, and admin roles | FutureSight purchase simulator |
| Simulated UPI mandates and scheduled allowances | Financial Digital Twin and Time Machine |
| Wallet, unused-balance carry-forward, transfers | Payment Guardian with configurable restrictions |
| Merchant QR payments and receipts | Smart Vaults and goal-impact intelligence |
| Atomic ledger and transaction history | Financial Autopilot rule builder |
| Audit logs and notifications | Campus Mode, Family Hub, and Group Wallets |
| Responsive dashboards and analytics | AI Copilot and explainable anomaly alerts |

## Repository status

Initial foundation — **not a complete website yet**. The repository has separate frontend, backend, and shared finance-core areas. It includes planning documents, deterministic money-management functions, tests, and continuous integration. The database, authentication, UI, and simulated transaction service are future implementation work.

## Quick start

Requirements: Node.js 22 or later and Git.

```bash
git clone https://github.com/nexhere123/Smart-Spending-Manager.git
cd Smart-Spending-Manager
npm test
```

There are no third-party runtime dependencies for this initial foundation.

### Example

```javascript
import { evaluatePurchase } from "./packages/finance-core/src/finance.mjs";

const result = evaluatePurchase({
  balance: 150000,          // ₹1,500.00; amounts in integer paise
  essentialReserve: 60000,  // ₹600.00
  savingsReserve: 30000,    // ₹300.00
  daysUntilAllowance: 5,
  purchase: 35000           // ₹350.00
});

console.log(result);
// Remaining discretionary balance: ₹250.00
// Daily discretionary budget after purchase: ₹50.00
```

The result is a planning estimate, not a guarantee of affordability. Later features must use authorized server-side data and honor the user's policy.

## Project documentation

- [Software requirements and acceptance criteria](docs/requirements/SRS.md)
- [Architecture and boundaries](docs/architecture/ARCHITECTURE.md)
- [Database relationships and invariants](database/DESIGN.md)
- [Development roadmap](docs/ROADMAP.md)
- [Contributing and Git workflow](CONTRIBUTING.md)
- [Security and privacy policy](SECURITY.md)

## Project structure

- `frontend/` — planned web application, organized into app shell, components,
  feature UI, API services, hooks, types, and utilities.
- `backend/` — planned API, organized by domain modules such as wallets,
  allowances, transactions, and goals.
- `packages/finance-core/` — shared pure finance calculations and their tests.
- `database/` — database design, migrations, and seed data.
- `docs/` — architecture, requirements, roadmap, and design decisions.

## Proposed technology stack

Next.js and TypeScript frontend, Node.js backend, PostgreSQL, Prisma, automated testing and GitHub Actions. Final versions and deployment choices will be agreed before implementation.

## Team collaboration

Use a feature branch and a pull request for each issue; keep commits small, run tests, and review schema or security changes with another teammate.

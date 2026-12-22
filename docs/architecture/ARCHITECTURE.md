# Proposed architecture

Use a modular monolith initially; deploy one backend with PostgreSQL. Keep the domain logic independent from UI and payment adapters.

```mermaid
flowchart TD
  U[Student / Parent / Merchant / Admin] --> UI[Responsive web application]
  UI --> API[Authenticated backend API]
  API --> AUTH[Identity and authorization]
  API --> AL[Allowance scheduler]
  API --> PAY[Transaction and ledger service]
  API --> F[FutureSight and Payment Guardian]
  API --> V[Vaults and goals]
  API --> A[Automation and notifications]
  AL --> SB[Simulated payment adapter]
  PAY --> SB
  AUTH --> DB[(PostgreSQL)]
  AL --> DB
  PAY --> DB
  F --> DB
  V --> DB
  A --> DB
```

## Core payment sequence

1. Authenticate the acting user and resolve the recipient on the server.
2. Validate positive amount, payment reference, recipient status, and idempotency key.
3. Read wallet and reservations consistently; evaluate Payment Guardian.
4. Apply the user's configured warning/approval policy; never bypass insufficient funds.
5. Within one database transaction, lock relevant accounts, recheck balances, write transfer and balanced entries, and update derived balances.
6. Commit, then notify the user and return a receipt. Retried requests return their original outcome.

## Trust boundaries

QR data is untrusted input; it identifies a sandbox recipient but never establishes authorization. Browser balances and user-supplied rules are not authority for money movement. Predictions are read-only calculations. AI outputs are explanatory rather than executable payment instructions. The sandbox adapter is isolated from real payment rails.

## Project modules

- `packages/finance-core/src/finance.mjs`: implemented pure forecast and guardian calculations.
- Future web layer: accessible, responsive screens and account onboarding.
- Future services: auth, wallet/ledger, allowance, QR, vault, automation, collaboration, merchant, audit.
- Future persistence: reviewed schema and migrations.

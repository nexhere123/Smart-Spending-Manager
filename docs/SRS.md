# Software requirements specification (draft)

## Purpose and scope

PocketPilot helps students, parents, and salaried users allocate spending money at regular intervals, retain unspent amounts, make simulated payments, and understand purchase trade-offs. Merchants receive simulated payments; admins manage system operations. No real-money transactions or bank connections are in scope.

## Functional requirements

| ID | Requirement | Acceptance criteria |
| --- | --- | --- |
| FR-01 | Account registration, sign-in and role authorization | Unique accounts; restricted endpoints reject unauthorized roles. |
| FR-02 | Simulated UPI mandate management | Mandates have pending, active, revoked or failed states; inactive mandates cannot collect. |
| FR-03 | Allowance scheduling | Users configure amount and recurrence; each scheduled occurrence produces at most one successful credit. |
| FR-04 | Wallet and carry-forward | Successful credits increase available balance; unused funds persist; insufficient funds prevent debits. |
| FR-05 | Peer transfers and merchant QR payments | Valid recipients, positive amounts and unique references required; debit and credit commit atomically. |
| FR-06 | Transaction history and ledger | Users see their authorized records; each successful transfer has equal debits and credits; reversals preserve history. |
| FR-07 | Smart Vaults and savings goals | Users can reserve money for categories or a target; reserved money is not double-counted. |
| FR-08 | FutureSight / Digital Twin | A purchase projection calculates impact on discretionary balance and days remaining without modifying records. |
| FR-09 | Payment Guardian | Before a payment, return allow, warn or block with reasons; insufficient wallet funds always block. |
| FR-10 | Financial Autopilot | Users define enabled conditions/actions; executions are idempotent and auditable. |
| FR-11 | Goal-based impact and Time Machine | Users compare goal dates and alternative spending scenarios; historical ledger remains immutable. |
| FR-12 | Family Hub | Consented parent/dependent links support allowance rules and approval requests. |
| FR-13 | Group Wallets and Campus Mode | Authorized members track shared expenses; merchants and campus services have distinct identities. |
| FR-14 | Merchant portal | Merchants generate sandbox QR codes, view authorized sales and request recorded reversals. |
| FR-15 | Analytics and AI Copilot | Insights use authorized data, show assumptions, and do not autonomously move funds. |
| FR-16 | Security and fraud alerts | Detect duplicate requests and flag unusual patterns with reasons; provide audit trail and notifications. |

## Non-functional requirements

- Correctness: money uses integer paise; amounts are validated; ledger posting is atomic and idempotent.
- Security: hashed passwords, secure sessions, server-side authorization, input validation, rate limits, no credentials committed.
- Privacy: minimize stored personal data; explicitly consent to group/family sharing; omit precise location by default.
- Accessibility: keyboard navigation, readable contrast and clear transaction feedback.
- Reliability: scheduler retries do not duplicate credits; database failures roll back transactions.
- Maintainability: modular domain logic, documented API contracts, reviewed migrations and repeatable tests.
- Usability: mobile and desktop layouts with clearly labeled simulated-money status.

## Key test scenarios

Successful allowance, revocation, duplicate execution, insufficient balance, invalid QR, concurrent debits, unauthorized wallet access, failed atomic transfer, refund/reversal, budget warning, protected reserve, and simulation without balance mutation.

## Out of scope

Real-money custody, actual UPI AutoPay integrations, regulated banking services, investment advice and storage of payment credentials.

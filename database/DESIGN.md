# Database design (draft, PostgreSQL)

This extends the original academic ER design. It is a design specification, not an applied migration.

## Original core entities

| Entity | Key relationships |
| --- | --- |
| USER | One wallet; many mandates, configurations, transactions. |
| UPI_MANDATE | Belongs to user; references allowance execution attempts. |
| WALLET | Unique user_id; one ledger account; balance derived/reconciled from ledger. |
| ALLOWANCE_CONFIG | Belongs to user; schedule, amount, status. |
| ALLOWANCE_EXECUTION | References config, mandate and wallet; unique scheduled occurrence. |
| TRANSACTION | Sender and receiver user references or merchant recipient as appropriate; amount, status, reference, time, optional coarse location. |
| MERCHANT | Has a ledger account and QR codes. |
| QR_CODE | Exactly one owning user or merchant; unique opaque identifier. |
| LEDGER_ACCOUNT | Exactly one wallet or merchant for those account types; sandbox system accounts may have neither. |
| LEDGER_ENTRY | References transaction and ledger account; debit or credit with positive amount. |

## Additions by phase

- Vaults: VAULT, VAULT_MOVEMENT, SAVINGS_GOAL, BUDGET_CATEGORY.
- Guardian and autopilot: SPENDING_RULE, RULE_EXECUTION, RECURRING_EXPENSE, FINANCIAL_FORECAST.
- Collaboration: FAMILY_LINK, APPROVAL_REQUEST, GROUP_WALLET, GROUP_MEMBER, GROUP_EXPENSE.
- Operations: NOTIFICATION, FRAUD_ALERT, AUDIT_LOG.

## Constraints and invariants

- Integer paise, positive transaction and ledger entry amounts; wallet available balances never negative.
- Unique email, phone number when collected, transaction reference and idempotency key; unique (config_id, scheduled_at) for allowance occurrences.
- Foreign keys point to the actual owner; LEDGER_ENTRY.ledger_account_id references LEDGER_ACCOUNT.ledger_account_id.
- Guard user/merchant exclusivity with a check constraint for QR_CODE.
- Verify that mandate, wallet, and allowance configuration belong to the same authorized owner before execution.
- Record successful credits/debits in one database transaction; reconcile balances with entries; reject unbalanced postings.
- Refunds are separately authorized reversal transactions, not deletion of history.
- Store timestamps in UTC; interpret schedules in the user's chosen timezone.
- Avoid storing unnecessary location, contact or payment details.

## Simplified ER view

```mermaid
erDiagram
  USER ||--|| WALLET : owns
  USER ||--o{ UPI_MANDATE : authorizes
  USER ||--o{ ALLOWANCE_CONFIG : configures
  ALLOWANCE_CONFIG ||--o{ ALLOWANCE_EXECUTION : schedules
  UPI_MANDATE ||--o{ ALLOWANCE_EXECUTION : funds
  WALLET ||--o{ ALLOWANCE_EXECUTION : receives
  USER o|--o{ TRANSACTION : sends
  USER o|--o{ TRANSACTION : receives
  MERCHANT o|--o{ TRANSACTION : receives
  USER o|--o{ QR_CODE : owns
  MERCHANT o|--o{ QR_CODE : owns
  WALLET o|--o| LEDGER_ACCOUNT : has
  MERCHANT o|--o| LEDGER_ACCOUNT : has
  TRANSACTION ||--o{ LEDGER_ENTRY : posts
  LEDGER_ACCOUNT ||--o{ LEDGER_ENTRY : records
  WALLET ||--o{ VAULT : reserves
  VAULT ||--o{ SAVINGS_GOAL : supports
```

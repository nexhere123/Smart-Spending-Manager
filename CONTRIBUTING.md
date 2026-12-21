# Contributing

## Workflow

1. Create or pick a GitHub issue with acceptance criteria.
2. Branch from the latest main: `git switch -c feature/short-description`.
3. Implement a small, reviewable change.
4. Run `npm test`. Add or update tests for domain changes.
5. Commit using a clear message (e.g., `feat: add allowance scheduler`).
6. Push your feature branch and open a pull request.
7. Request teammate review; merge only after checks pass.

Never commit real account details, UPI IDs, secrets, or personal academic documents. Keep sandbox fixtures synthetic. Use integer paise, explicit currency assumptions, and stable transaction references. Document new requirements and migrations.

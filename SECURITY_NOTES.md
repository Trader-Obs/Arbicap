# Security notes before deployment

The original uploaded project included live-looking database credentials, JWT signing secrets, an email-provider API key and an administrator credential in example/documentation files. These values have been removed from this copy. Treat every previously exposed value as compromised and rotate it in the provider console/database before using this project.

1. Rotate the database password and update the production `DATABASE_URL`.
2. Generate new, independent `JWT_SECRET` and `REFRESH_TOKEN_SECRET` values. This invalidates existing sessions; users may need to sign in again.
3. Revoke and replace the exposed email-provider API key.
4. Change the administrator password and verify administrator roles directly in the database.
5. Keep the real `.env` file outside source control. Use `.env.example` only as a template.
6. Configure company deposit wallet addresses and confirm each network before accepting deposits.

Do not accept deposits or process withdrawals until the custody addresses, database backups, ledger reconciliation and manual payout procedure have been independently verified.

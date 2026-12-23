# Arbicap

Arbicap is a web-based trading platform with a Node.js/Express API and PostgreSQL-backed user, wallet, transaction and order records.

## Local setup

1. Install Node.js (LTS) and PostgreSQL. Redis is also required by the current matching, session and notification services.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and replace every placeholder with your own credentials. Never commit `.env`.
4. Configure the company wallet addresses and any required XRP destination tag in the backend environment before enabling deposits.
5. Run `npm test` for JavaScript syntax checks.
6. Run `npm start` to start the API. The server runs the schema migration and wallet-provisioning step at startup.

## Important financial workflow

- Deposit submissions are pending until an administrator verifies the transaction and approves it.
- Withdrawal requests reserve the requested balance. The administrator must send the payout externally and then use **Mark paid**, or reject the request to release the reservation.
- Admin credit/debit actions update the user's wallet and create a corresponding transaction ledger record.
- Market orders are temporarily disabled; limit and stop-limit orders are routed through the backend.

Read `PATCH_NOTES.md` and `SECURITY_NOTES.md` before deployment. The original archive contained exposed credentials; rotate those values in their provider consoles before using this project.

This repository has not been end-to-end tested against your deployed database, Redis instance, email provider, blockchain wallets or admin account. Use test accounts and small test transactions before accepting real funds.

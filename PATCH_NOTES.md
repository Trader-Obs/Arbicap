# Arbicap repair notes

## Implemented in this revision

- Profile form now sends a real authenticated PATCH request and reloads persisted profile data before reporting success. Backend profile updates accept explicitly supplied fields and return the saved record.
- User wallets are provisioned for existing users during database initialization and for new registrations.
- Wallet page loads balances and transaction history from the API. Deposit addresses are requested from the custody service rather than hardcoded in the browser.
- Deposit submission now creates a pending-review transaction; it no longer reports a deposit as confirmed or credits the wallet on the frontend.
- Withdrawals now create pending manual-review requests. Admins can reject them (releasing reserved funds) or mark them paid after completing the external transfer (debiting the wallet). KYC level 2 remains required.
- Admin user list includes real users and wallet balances. User detail shows wallets and recent transactions. Admin credit/debit actions write ledger transactions and update balances atomically, with insufficient-funds protection for debits.
- Trading page reads available balances from the wallet API, submits limit/stop-limit orders to the backend and cancels orders through the API.
- Unsafe market-order submission is disabled until matching-engine liquidity and balance reservation are properly validated.
- Removed exposed credential values from `.env.example` and removed the administrator credential from `MANUAL_FIXES.md`. Added `SECURITY_NOTES.md` with mandatory credential-rotation steps.

## Deployment requirements and limitations

- Configure the actual database, Redis, email provider, JWT secrets and company custody addresses in the deployment environment. The `.env.example` file contains placeholders only.
- Rotate every credential that appeared in the original uploaded archive. Removing it from this copy does not revoke the old value.
- Existing production database schema must be migrated/restarted so the wallet provisioning step runs. Back up the database first.
- Live database integration, email delivery, blockchain address configuration, admin login, real deposit verification and external manual payouts cannot be tested from this archive alone; they require the deployment's configured services and credentials.
- This is not a production-readiness certification. Perform end-to-end testing with test accounts and small test transactions before enabling real deposits or payouts.

# BakiBook BD

A digital baki khata (credit ledger) for small shops in Bangladesh.
Shop owners track customer credit, payments, and overdue dues from
their phone instead of a paper notebook.

## Features
- Secure shop accounts (ASP.NET Core Identity + JWT); each shop sees
  only its own data
- Customer management with Bangladeshi mobile validation, search,
  soft delete, and opening due
- Baki/payment ledger with automatic balance calculation and
  overpayment protection
- Dashboard with total outstanding, monthly credit/payment, and an
  overdue list (no payment in 30+ days)
- Printable customer statement with running balance
- One-tap WhatsApp due reminders (no paid SMS API)

## Tech stack
- **Backend:** ASP.NET Core Web API, Clean Architecture
  (Domain / Application / Infrastructure / API), EF Core,
  FluentValidation, Swagger
- **Frontend:** Next.js (App Router), TypeScript, Tailwind CSS, Zod,
  Server Actions, JWT in httpOnly cookie
- **Database:** PostgreSQL on Neon
- **Tests:** xUnit unit tests for balance and overdue rules

## Architecture
Frontend (Next.js) -> HTTP/JSON + JWT -> API -> Application ->
Domain; Infrastructure implements repositories with EF Core.
Balance is computed from ledger entries
(opening due + credit - payment), never stored.

## Run locally
Backend: set the Neon connection string and JWT key in
BakiBook.Api User Secrets, run migrations
(`Update-Database`), start the API on http://localhost:5000.
Frontend: `npm install`, set `API_URL=http://localhost:5000`
in `frontend/.env.local`, then `npm run dev`.
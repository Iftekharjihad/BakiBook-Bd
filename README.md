# BakiBook BD

A digital baki khata (credit ledger) for small shops in Bangladesh.
Shop owners track customer credit, payments, and overdue dues from
their phone instead of a paper notebook.

> **Live demo:** https://baki-book-bd.vercel.app
> **API:** https://bakibook-api.onrender.com/api/health
>
> Note: the API runs on a free tier and may take ~50 seconds to wake up on the first request.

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

### V2 features
- **Monthly report + chart** — last 6 months of credit vs payment on
  the dashboard (Bangladesh time)
- **Excel/CSV export** — download all customers with balances, or one
  customer's ledger with running balance (UTF-8 BOM, opens cleanly in
  Excel)
- **Staff accounts + roles** — the owner creates staff logins for the
  shop; staff can view/add customers, products and entries, but cannot
  delete anything or manage staff (enforced in the API, hidden in UI)
- **Product catalog** — manage products (name, unit, price); picking a
  product + quantity while adding a baki entry auto-fills amount and note
- **Password reset** — forgot-password email flow with Identity reset
  tokens and configurable SMTP (see env vars below)
- **PWA** — installable on the phone home screen, app-shell caching and
  an offline fallback page (new entries still need a connection)

## Tech stack
- **Backend:** ASP.NET Core Web API, Clean Architecture
  (Domain / Application / Infrastructure / API), EF Core,
  FluentValidation, Swagger
- **Frontend:** Next.js (App Router), TypeScript, Tailwind CSS, Zod,
  Server Actions, JWT in httpOnly cookie
- **Database:** PostgreSQL on Neon
- **Tests:** xUnit unit tests for balance, overdue, monthly report and
  CSV export rules

## Architecture
Frontend (Next.js) -> HTTP/JSON + JWT -> API -> Application ->
Domain; Infrastructure implements repositories with EF Core.
Balance is computed from ledger entries
(opening due + credit - payment), never stored.
Staff accounts carry a `shopOwnerId` claim, so every query still
filters by the shop owner's id; the `role` claim gates delete/staff
endpoints.

## Run locally
Backend: set the Neon connection string and JWT key in
BakiBook.Api User Secrets, run migrations
(`Update-Database`), start the API on http://localhost:5000.
Frontend: `npm install`, set `API_URL=http://localhost:5000`
in `frontend/.env.local`, then `npm run dev`.

## Database migration (V2)
V2 adds one migration: `AddStaffAndProducts` (staff role columns on
users + Products table). Apply it before deploying the new API:

```powershell
# Package Manager Console (Default project: BakiBook.Infrastructure)
Update-Database -Project BakiBook.Infrastructure -StartupProject BakiBook.Api
```

or with the EF CLI:

```bash
dotnet ef database update --project backend/BakiBook.Infrastructure --startup-project backend/BakiBook.Api
```

Existing users become owners automatically (`Role = "Owner"` default).

## Environment variables
API (Render / User Secrets):
- `ConnectionStrings__DefaultConnection` — Neon connection string
- `Jwt__Key` — JWT signing key (32+ characters)
- `App__FrontendUrl` — frontend URL used in password-reset links,
  e.g. `https://baki-book-bd.vercel.app`
- `Email__Host`, `Email__Port` (587), `Email__Username`,
  `Email__Password`, `Email__FromEmail`, `Email__FromName`,
  `Email__EnableSsl` — SMTP settings for password-reset email.
  If `Email__Host`/`Email__FromEmail` are empty, reset emails are
  skipped (logged) and the API still responds generically.

Frontend (Vercel): `API_URL` — API base URL, no trailing slash.

See `V2-NOTES.md` for a feature-by-feature walkthrough (Roman Bangla).

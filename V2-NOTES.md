# BakiBook BD V2 — ki ki add holo (Roman Bangla notes)

V2-te 6-ta feature add hoyeche. Niche prottekta ki kore, kon file-e ache,
keno evabe kora, ar interview-te ki bolben — shob sajano ache.

---

## 1. Monthly report + chart
- **Ki kore:** Dashboard-e shesh 6 masher baki (credit) vs payment-er
  grouped bar chart. Bangladesh time onujayi mash hisab hoy.
- **Backend:** `GET /api/reports/monthly` — `ReportsController`,
  `ReportService`, ar pure logic `MonthlyReportCalculator`
  (Application/Services). Entry-gulo mash onujayi group kore, khali
  mash-e 0 bosay (zero-fill), soft-deleted entry bad.
- **Frontend:** `components/dashboard/MonthlyChart.tsx` — kono chart
  library na, div diye bar banano (halka, bundle chhoto).
- **Interview point:** "Report-er hisab-ta alada pure calculator class-e
  rekhechi, tai database charai unit test kora jay. Chart-er jonno
  library na niye CSS bar use korechi karon data matro 6 mash."

## 2. Excel/CSV export
- **Ki kore:** Customers page theke shob customer + balance CSV
  download; khata page theke ek customer-er ledger CSV (running
  balance shoho). Excel-e khulle Bangla/৳ thik dekhabe karon file-er
  shurute UTF-8 BOM ache.
- **Backend:** `GET /api/export/customers.csv`,
  `GET /api/customers/{id}/ledger.csv` — `ExportController`,
  `ExportService`, pure `CsvExportBuilder` (comma/quote thakle thikmoto
  escape kore).
- **Frontend:** `app/api/export/...` route handler — browser theke
  download hobe, kintu JWT httpOnly cookie-te thake bole Next.js server
  majhkhane proxy kore Bearer token diye API theke file ane.
- **Interview point:** "Token browser JavaScript-e nai bole download-ta
  Next.js route handler diye proxy korechi — security ar UX duitai thik
  thake."

## 3. Staff account + role
- **Ki kore:** Malik (Owner) Staff page theke kormocharir login banate
  pare. Staff customer/product/entry dekhte o add korte pare, kintu
  **delete korte pare na**, staff manage-o korte pare na.
- **Design:** Identity role table na baniye user-er upor `Role`
  ("Owner"/"Staff") ar `ShopOwnerId` column. JWT-te `role` ar
  `shopOwnerId` claim jay. Shob query ager motoi OwnerId diye filter
  hoy — staff-er khetre OwnerId holo malik-er Id, tai data isolation
  ek-i niyome chole. Delete endpoint-gulo backend-e staff hole 403
  (Forbid) dey; UI-teo button lukano.
- **Purono user:** Migration-e `Role`-er default "Owner", tai ager
  account auto malik. Ekbar logout/login korle notun claim ashbe.
- **File:** `StaffController`, `StaffService` (Infrastructure/Identity),
  frontend `app/staff/`.
- **Interview point:** "Multi-user shop-er jonno tenant id holo
  ShopOwnerId. Role claim diye authorization, ar UI hide kora sudhu
  shubidhar jonno — asol surakkha backend-e."

## 4. Product catalog
- **Ki kore:** Products page-e ponno (naam, unit, daam) add/edit.
  Khata-te baki entry deyar somoy product + poriman select korle amount
  (daam × poriman) ar note ("Chal x 5 kg") auto boshe jay; chaile haate
  bodlano jay.
- **Backend:** `Product` entity (Domain), `ProductsController`
  `api/products` CRUD, soft delete. Ledger entry-te product id save hoy
  na — note-e lekha thake, tai ledger schema bodlate hoy ni.
- **Interview point:** "Product picker-ta UX shubidha; ledger-er asol
  record amount + note-i, tai purono hisab-er niyom bodlay ni."

## 5. Password reset
- **Ki kore:** Login page-e "Password bhule gechen?" → email dile reset
  link jay → link khule notun password. Email ache kina ta response-e
  bojha jay na (account enumeration bondho).
- **Backend:** Identity-r `GeneratePasswordResetTokenAsync` /
  `ResetPasswordAsync`, `IEmailSender` abstraction, SMTP diye pathano
  (`SmtpEmailSender`, System.Net.Mail — notun package nai).
- **Config lagbe (Render env var):** `App__FrontendUrl`
  (https://baki-book-bd.vercel.app), `Email__Host`, `Email__Port`,
  `Email__Username`, `Email__Password`, `Email__FromEmail`.
  SMTP config na thakle email jabe na, kintu API error dibe na — log-e
  warning thakbe. Gmail use korle App Password lagbe.
- **Sotorkota:** Reset token Data Protection key diye sign hoy. Render
  free tier-e filesystem ephemeral bole restart/redeploy hole ager
  pathano reset link batil hote pare — user abar request korlei hobe.
- **Interview point:** "Token nije banai ni, Identity-r token provider
  use korechi; email pathano interface-er pichone rekhechi jate pore
  SendGrid/SES-e bodlano shohoj hoy."

## 6. PWA / offline
- **Ki kore:** Phone-e "Add to Home Screen" kore app-er moto install
  kora jay (manifest + icon). Service worker app shell/static file
  cache kore, internet na thakle offline page dekhay, age khola page
  cache theke aste pare.
- **Ki kore na (sotyi kotha):** Offline-e notun entry/customer add hobe
  na — data sync (queue + conflict resolve) V3-r kaj. Offline-e cache
  theke purono page dekhale seta stale hote pare.
- **File:** `frontend/public/manifest.webmanifest`, `public/sw.js`,
  `public/icons/`, `app/offline/page.tsx`, `components/PwaRegister.tsx`
  (sudhu production-e register hoy).
- **Interview point:** "PWA diye installability ar shell caching
  korechi; full offline sync alada boro kaj bole scope-e rakhi ni —
  limitation-ta clear kore bolte pari."

---

## Deploy korar age ja korte hobe
1. **Migration apply** (Neon database-e), local theke:
   Package Manager Console-e (Default project BakiBook.Infrastructure):
   `Update-Database -Project BakiBook.Infrastructure -StartupProject BakiBook.Api`
2. **Render env var add:** `App__FrontendUrl=https://baki-book-bd.vercel.app`
   ar chaile `Email__*` SMTP setting-gulo.
3. Zip-er code diye local folder replace kore GitHub-e push — Render
   (API) ar Vercel (frontend) auto redeploy hobe.
4. Deploy-er por ekbar logout/login kore test: staff banano, product
   add, chart, CSV download, forgot password.

## Test
- Notun unit test: `MonthlyReportCalculatorTests`,
  `CsvExportBuilderTests` (ager balance/overdue test shoho mot 19-ta).
- `Microsoft.NET.Test.Sdk` 17.14.1 → 18.13.0 update kora hoyeche
  (net11.0-r shate purono version-e testhost connect hoto na).

## UI overhaul (professional look)

Pura website-er chehara notun kore sajano hoyeche — feature/logic ek-i ache, sudhu design:

- **Login/Register/Forgot/Reset page:** ekhon split-screen. Baam pashe emerald-teal gradient branding panel (logo, "Kagojer khata ekhon apnar phone-e" tagline, feature list, nomuna hisab card), dan pashe sundor form card — styled input, focus ring, gradient button. Mobile-e upore choto gradient banner, niche form.
- **Navbar:** upore sticky navbar — scroll korleo theke jay. Logo + dokaner naam, Dashboard/Customers/Products/Staff link (Staff link sudhu Owner dekhbe), je page-e achen seta gradient diye highlight, dan pashe apnar naam + Owner/Staff badge + Logout. Mobile-e hamburger menu.
- **Background:** halka emerald-teal-amber gradient glow + subtle dot pattern — sada faka na, abar chokheo lage na.
- **Shob page-e ek design:** dashboard greeting + card, customer/product/staff list, khata page, form — shob jaygay ek-i card, button, badge, empty-state style. Niche choto footer-o ache.
- **Design tokens:** brand rong emerald (#059669) → teal (#0d9488) gradient, amber accent, gol corner (rounded-3xl card), norom shadow. Shob reusable class `globals.css`-e: `.bb-card`, `.bb-input`, `.bb-btn-primary`, `.bb-btn-secondary`, `.bb-btn-danger`, `.bb-empty`, `.bb-row` — notun page banale egulo use korlei design mile jabe.
- Statement print ager motoi porishkar sada — navbar/footer/background print-e ashe na.

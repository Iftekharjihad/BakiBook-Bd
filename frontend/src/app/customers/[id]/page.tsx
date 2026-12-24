import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import AppFooter from "@/components/AppFooter";
import AppHeader from "@/components/AppHeader";
import DeleteEntryButton from "@/components/customers/DeleteEntryButton";
import LedgerEntryForm from "@/components/customers/LedgerEntryForm";
import { createLedgerEntryAction } from "@/lib/actions/ledger";
import {
  ApiError,
  getCustomerLedgerRequest,
  getCustomerRequest,
  getProductsRequest,
} from "@/lib/api";
import { getCurrentUser, getToken } from "@/lib/auth";
import { formatTaka } from "@/lib/format";
import { whatsAppReminderLink } from "@/lib/whatsapp";

export const instant = false;

function todayInBangladesh(): string {
  return new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

function formatDate(date: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

export default async function CustomerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [user, token, { id }] = await Promise.all([
    getCurrentUser(),
    getToken(),
    params,
  ]);
  if (!user || !token) redirect("/login");

  let customer;
  let ledger;
  try {
    [customer, ledger] = await Promise.all([
      getCustomerRequest(token, id),
      getCustomerLedgerRequest(token, id),
    ]);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  }

  // Product picker optional — product load na holeo khata cholbe.
  const products = await getProductsRequest(token).catch(() => []);

  return (
    <>
      <AppHeader user={user} />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-10 pt-6 sm:px-6 sm:pt-8">

        <div className="bb-card bb-fade-up">
          <Link
            href="/customers"
            className="inline-flex items-center gap-1 text-sm font-bold text-emerald-700 transition hover:text-emerald-900 hover:underline"
          >
            ← Shob customer
          </Link>
          <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 text-xl font-bold text-white shadow-sm">
                {customer.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">{customer.name}</h2>
                <p className="mt-1 text-sm text-slate-500">
                  {customer.phone}
                  {customer.address ? ` · ${customer.address}` : ""}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {ledger.currentBalance > 0 && (
                <a
                  href={whatsAppReminderLink({
                    customerName: customer.name,
                    phone: customer.phone,
                    shopName: user.shopName,
                    currentBalance: ledger.currentBalance,
                  })}
                  target="_blank"
                  rel="noreferrer"
                  className="bb-btn-whatsapp"
                >
                  WhatsApp reminder
                </a>
              )}
              <a
                href={`/api/export/customers/${customer.id}/ledger`}
                className="bb-btn-secondary"
              >
                Ledger CSV
              </a>
              <Link
                href={`/customers/${customer.id}/statement`}
                className="bb-btn-secondary"
              >
                Statement
              </Link>
              <Link
                href={`/customers/${customer.id}/edit`}
                className="bb-btn-secondary"
              >
                Edit
              </Link>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-red-600 via-rose-600 to-rose-500 p-5 text-white shadow-lg shadow-red-600/25">
              <p className="text-sm font-medium text-red-100">Current baki</p>
              <p className="mt-1 text-3xl font-extrabold tracking-tight">
                {formatTaka(ledger.currentBalance)}
              </p>
            </div>
            <div className="rounded-3xl bg-amber-50 p-5 ring-1 ring-amber-100">
              <p className="text-sm font-medium text-amber-700">Mot baki neya</p>
              <p className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">
                {formatTaka(ledger.openingDue + ledger.totalCredit)}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Opening {formatTaka(ledger.openingDue)} + notun{" "}
                {formatTaka(ledger.totalCredit)}
              </p>
            </div>
            <div className="rounded-3xl bg-emerald-50 p-5 ring-1 ring-emerald-100">
              <p className="text-sm font-medium text-emerald-700">Mot ferot deya</p>
              <p className="mt-1 text-2xl font-extrabold tracking-tight text-emerald-800">
                {formatTaka(ledger.totalPayment)}
              </p>
            </div>
          </div>
        </div>

        <div className="bb-fade-up mt-6 grid items-start gap-6 lg:grid-cols-[380px_1fr]">
          <div className="bb-card lg:sticky lg:top-24">
            <h3 className="mb-4 text-lg font-bold text-slate-900">Notun entry</h3>
            <LedgerEntryForm
              action={createLedgerEntryAction.bind(null, customer.id)}
              today={todayInBangladesh()}
              products={products}
            />
          </div>

          <div className="bb-card">
            <h3 className="text-lg font-bold text-slate-900">Len-den history</h3>
            {ledger.entries.length === 0 ? (
              <p className="bb-empty mt-6 text-slate-600">
                Ekhono kono entry nai. Prothom baki ba payment entry din.
              </p>
            ) : (
              <ul className="mt-4 space-y-3">
                {ledger.entries.map((entry) => (
                  <li
                    key={entry.id}
                    className="bb-row flex flex-wrap items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-full text-lg font-black ${
                          entry.type === "Credit"
                            ? "bg-red-50 text-red-600 ring-1 ring-red-100"
                            : "bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100"
                        }`}
                      >
                        {entry.type === "Credit" ? "+" : "−"}
                      </span>
                      <div>
                        <p
                          className={`font-bold ${
                            entry.type === "Credit" ? "text-red-700" : "text-emerald-700"
                          }`}
                        >
                          {entry.type === "Credit" ? "Baki" : "Payment"}{" "}
                          {formatTaka(entry.amount)}
                        </p>
                        <p className="mt-0.5 text-sm text-slate-500">
                          {formatDate(entry.entryDate)}
                          {entry.note ? ` · ${entry.note}` : ""}
                        </p>
                      </div>
                    </div>
                    {user.role !== "Staff" && (
                      <DeleteEntryButton customerId={customer.id} entryId={entry.id} />
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </main>
      <AppFooter />
    </>
  );
}

import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import DeleteEntryButton from "@/components/customers/DeleteEntryButton";
import LedgerEntryForm from "@/components/customers/LedgerEntryForm";
import { createLedgerEntryAction } from "@/lib/actions/ledger";
import { ApiError, getCustomerLedgerRequest, getCustomerRequest } from "@/lib/api";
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

  return (
    <main className="min-h-screen p-4 sm:p-8">
      <section className="mx-auto w-full max-w-5xl">
        <AppHeader user={user} />

        <div className="mt-6 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <Link
            href="/customers"
            className="text-sm font-medium text-emerald-700 hover:underline"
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
                  className="rounded-xl bg-green-600 px-4 py-2 font-semibold text-white shadow-sm transition hover:bg-green-700"
                >
                  WhatsApp reminder
                </a>
              )}
              <Link
                href={`/customers/${customer.id}/statement`}
                className="rounded-xl border border-slate-300 px-4 py-2 font-medium text-slate-700 transition hover:bg-slate-100"
              >
                Statement
              </Link>
              <Link
                href={`/customers/${customer.id}/edit`}
                className="rounded-xl border border-slate-300 px-4 py-2 font-medium text-slate-700 transition hover:bg-slate-100"
              >
                Edit
              </Link>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl bg-gradient-to-br from-red-600 to-rose-500 p-5 text-white shadow-lg shadow-red-600/20">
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

        <div className="mt-6 grid gap-6 lg:grid-cols-[380px_1fr]">
          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
            <h3 className="mb-4 text-lg font-semibold text-slate-900">Notun entry</h3>
            <LedgerEntryForm
              action={createLedgerEntryAction.bind(null, customer.id)}
              today={todayInBangladesh()}
            />
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
            <h3 className="text-lg font-semibold text-slate-900">Len-den history</h3>
            {ledger.entries.length === 0 ? (
              <p className="mt-6 rounded-3xl bg-slate-50 p-6 text-center text-slate-600">
                Ekhono kono entry nai. Prothom baki ba payment entry din.
              </p>
            ) : (
              <ul className="mt-4 space-y-3">
                {ledger.entries.map((entry) => (
                  <li
                    key={entry.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-slate-100 p-4 transition hover:shadow-sm"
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
                    <DeleteEntryButton customerId={customer.id} entryId={entry.id} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
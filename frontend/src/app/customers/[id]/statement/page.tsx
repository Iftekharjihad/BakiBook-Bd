import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import PrintButton from "@/components/customers/PrintButton";
import { ApiError, getCustomerLedgerRequest, getCustomerRequest } from "@/lib/api";
import { getCurrentUser, getToken } from "@/lib/auth";
import { formatTaka } from "@/lib/format";

export const instant = false;

function formatDate(date: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

export default async function CustomerStatementPage({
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

  // Statement-e purono theke notun, running balance shoho
  const chronologicalEntries = [...ledger.entries].reverse();
  let runningBalance = ledger.openingDue;
  const rows = chronologicalEntries.map((entry) => {
    runningBalance += entry.type === "Credit" ? entry.amount : -entry.amount;
    return { entry, balanceAfter: runningBalance };
  });

  const today = new Date(Date.now() + 6 * 60 * 60 * 1000)
    .toISOString()
    .slice(0, 10);

  return (
    <main className="min-h-screen p-4 sm:p-8 print:bg-white print:p-0">
      <section className="mx-auto w-full max-w-3xl">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Link
            href={`/customers/${customer.id}`}
            className="bb-btn-secondary"
          >
            ← Khata-te firun
          </Link>
          <PrintButton />
        </div>

        <div className="rounded-3xl bg-white p-8 shadow-[0_16px_40px_-20px_rgb(6_78_59/0.4)] ring-1 ring-emerald-100 print:rounded-none print:p-0 print:shadow-none print:ring-0">
          <div className="border-b border-gray-200 pb-6 text-center">
            <h1 className="text-2xl font-bold text-gray-900">{user.shopName}</h1>
            <p className="mt-1 text-sm text-gray-600">Baki statement</p>
            <p className="mt-1 text-xs text-gray-500">
              Tarikh: {formatDate(today)}
            </p>
          </div>

          <div className="flex flex-wrap justify-between gap-4 py-6">
            <div>
              <p className="text-sm text-gray-500">Customer</p>
              <p className="font-semibold text-gray-900">{customer.name}</p>
              <p className="text-sm text-gray-600">
                {customer.phone}
                {customer.address ? ` · ${customer.address}` : ""}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Current baki</p>
              <p className="text-2xl font-bold text-red-700">
                {formatTaka(ledger.currentBalance)}
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-gray-200 text-gray-500">
                  <th className="py-2 pr-3 font-medium">Tarikh</th>
                  <th className="py-2 pr-3 font-medium">Biboron</th>
                  <th className="py-2 pr-3 text-right font-medium">Baki</th>
                  <th className="py-2 pr-3 text-right font-medium">Ferot</th>
                  <th className="py-2 text-right font-medium">Balance</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="py-2 pr-3 text-gray-600">—</td>
                  <td className="py-2 pr-3 text-gray-800">Opening baki</td>
                  <td className="py-2 pr-3 text-right text-gray-800">
                    {formatTaka(ledger.openingDue)}
                  </td>
                  <td className="py-2 pr-3 text-right text-gray-400">—</td>
                  <td className="py-2 text-right font-medium text-gray-900">
                    {formatTaka(ledger.openingDue)}
                  </td>
                </tr>
                {rows.map(({ entry, balanceAfter }) => (
                  <tr key={entry.id} className="border-b border-gray-100">
                    <td className="py-2 pr-3 text-gray-600">
                      {formatDate(entry.entryDate)}
                    </td>
                    <td className="py-2 pr-3 text-gray-800">
                      {entry.note ?? (entry.type === "Credit" ? "Baki" : "Payment")}
                    </td>
                    <td className="py-2 pr-3 text-right text-red-700">
                      {entry.type === "Credit" ? formatTaka(entry.amount) : "—"}
                    </td>
                    <td className="py-2 pr-3 text-right text-green-700">
                      {entry.type === "Payment" ? formatTaka(entry.amount) : "—"}
                    </td>
                    <td className="py-2 text-right font-medium text-gray-900">
                      {formatTaka(balanceAfter)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex justify-between border-t border-gray-200 pt-4 font-semibold text-gray-900">
            <span>Mot baki neya: {formatTaka(ledger.openingDue + ledger.totalCredit)}</span>
            <span>Mot ferot: {formatTaka(ledger.totalPayment)}</span>
          </div>

          <p className="mt-8 text-center text-xs text-gray-400">
            BakiBook BD diye toiri
          </p>
        </div>
      </section>
    </main>
  );
}
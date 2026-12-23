import Link from "next/link";
import { redirect } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import DeleteCustomerButton from "@/components/customers/DeleteCustomerButton";
import { getCustomersRequest } from "@/lib/api";
import { getCurrentUser, getToken } from "@/lib/auth";
import { formatTaka } from "@/lib/format";

export const instant = false;

export default async function CustomersPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string }>;
}) {
  const [user, token, params] = await Promise.all([
    getCurrentUser(),
    getToken(),
    searchParams,
  ]);
  if (!user || !token) redirect("/login");

  const search = params.search?.trim() ?? "";
  const customers = await getCustomersRequest(token, search || undefined);

  return (
    <main className="min-h-screen p-4 sm:p-8">
      <section className="mx-auto w-full max-w-5xl">
        <AppHeader user={user} />

        <div className="mt-6 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Customers</h2>
              <p className="mt-1 text-sm text-slate-500">
                Mot {customers.length} jon customer
              </p>
            </div>
            <Link
              href="/customers/new"
              className="rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-2 font-semibold text-white shadow-sm transition hover:from-emerald-700 hover:to-teal-700"
            >
              + Notun customer
            </Link>
          </div>

          <form action="/customers" className="mt-5 flex gap-2">
            <input
              name="search"
              type="search"
              defaultValue={search}
              placeholder="Naam ba mobile number diye khujun"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
            />
            <button
              type="submit"
              className="rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white transition hover:bg-slate-700"
            >
              Khujun
            </button>
            {search && (
              <Link
                href="/customers"
                className="rounded-xl border border-slate-300 px-4 py-3 font-medium text-slate-700 transition hover:bg-slate-100"
              >
                Clear
              </Link>
            )}
          </form>

          {customers.length === 0 ? (
            <div className="mt-8 rounded-3xl bg-slate-50 p-8 text-center">
              <p className="font-medium text-slate-800">
                {search
                  ? "Ei search-e kono customer pawa jayni."
                  : "Ekhono kono customer nai."}
              </p>
              {!search && (
                <Link
                  href="/customers/new"
                  className="mt-4 inline-block rounded-xl bg-emerald-700 px-5 py-3 font-semibold text-white transition hover:bg-emerald-800"
                >
                  Prothom customer add korun
                </Link>
              )}
            </div>
          ) : (
            <ul className="mt-6 space-y-3">
              {customers.map((customer) => (
                <li
                  key={customer.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-slate-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 text-lg font-bold text-white shadow-sm">
                      {customer.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{customer.name}</p>
                      <p className="mt-0.5 text-sm text-slate-500">
                        {customer.phone}
                        {customer.address ? ` · ${customer.address}` : ""}
                      </p>
                      <span
                        className={`mt-2 inline-block rounded-full px-2.5 py-1 text-xs font-bold ${
                          customer.currentBalance > 0
                            ? "bg-red-50 text-red-700 ring-1 ring-red-100"
                            : "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100"
                        }`}
                      >
                        {customer.currentBalance > 0
                          ? `Baki ${formatTaka(customer.currentBalance)}`
                          : "Baki nai ✓"}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Link
                      href={`/customers/${customer.id}`}
                      className="rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-2 font-semibold text-white shadow-sm transition hover:from-emerald-700 hover:to-teal-700"
                    >
                      Khata
                    </Link>
                    <Link
                      href={`/customers/${customer.id}/edit`}
                      className="rounded-xl border border-slate-300 px-4 py-2 font-medium text-slate-700 transition hover:bg-slate-100"
                    >
                      Edit
                    </Link>
                    <DeleteCustomerButton
                      customerId={customer.id}
                      customerName={customer.name}
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </main>
  );
}
import Link from "next/link";
import { redirect } from "next/navigation";
import AppFooter from "@/components/AppFooter";
import AppHeader from "@/components/AppHeader";
import DeleteCustomerButton from "@/components/customers/DeleteCustomerButton";
import PageHeader from "@/components/PageHeader";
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
    <>
      <AppHeader user={user} />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-10 pt-6 sm:px-6 sm:pt-8">

        <PageHeader
          title="Customers"
          subtitle={`Mot ${customers.length} jon customer apnar khata-te ache.`}
        />
        <div className="bb-card bb-fade-up mt-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Customer list</h2>
              <p className="mt-1 text-sm text-slate-500">
                Naam ba mobile diye khuje khata khulun.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href="/api/export/customers"
                className="bb-btn-secondary"
              >
                Excel/CSV download
              </a>
              <Link
                href="/customers/new"
                className="bb-btn-primary"
              >
                + Notun customer
              </Link>
            </div>
          </div>

          <form action="/customers" className="mt-5 flex gap-2">
            <input
              name="search"
              type="search"
              defaultValue={search}
              placeholder="Naam ba mobile number diye khujun"
              className="bb-input"
            />
            <button
              type="submit"
              className="bb-btn-dark px-5 py-3"
            >
              Khujun
            </button>
            {search && (
              <Link
                href="/customers"
                className="bb-btn-secondary px-4 py-3"
              >
                Clear
              </Link>
            )}
          </form>

          {customers.length === 0 ? (
            <div className="bb-empty mt-8">
              <p className="font-medium text-slate-800">
                {search
                  ? "Ei search-e kono customer pawa jayni."
                  : "Ekhono kono customer nai."}
              </p>
              {!search && (
                <Link
                  href="/customers/new"
                  className="bb-btn-primary mt-4 px-5 py-3"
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
                  className="bb-row flex flex-wrap items-center justify-between gap-4"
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
                      className="bb-btn-primary"
                    >
                      Khata
                    </Link>
                    <Link
                      href={`/customers/${customer.id}/edit`}
                      className="bb-btn-secondary"
                    >
                      Edit
                    </Link>
                    {user.role !== "Staff" && (
                      <DeleteCustomerButton
                        customerId={customer.id}
                        customerName={customer.name}
                      />
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
      <AppFooter />
    </>
  );
}

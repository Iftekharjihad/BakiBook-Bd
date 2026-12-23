import Link from "next/link";
import { redirect } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import { getDashboardRequest } from "@/lib/api";
import { getCurrentUser, getToken } from "@/lib/auth";
import { formatTaka } from "@/lib/format";
import { whatsAppReminderLink } from "@/lib/whatsapp";

export const instant = false;

export default async function DashboardPage() {
  const [user, token] = await Promise.all([getCurrentUser(), getToken()]);
  if (!user || !token) redirect("/login");

  const dashboard = await getDashboardRequest(token);

  const cards = [
  { label: "Mot baki (shob customer)", value: formatTaka(dashboard.totalOutstanding),
    hint: `${dashboard.customersWithDue} jon customer-er baki ache`,
    accent: "border-red-500 bg-red-50 text-red-700" },
  { label: "Mot customer", value: String(dashboard.totalCustomers),
    hint: "Khata-te registered",
    accent: "border-sky-500 bg-sky-50 text-sky-700" },
  { label: "Ei mashe baki gelo", value: formatTaka(dashboard.totalCreditThisMonth),
    hint: "Notun credit entry",
    accent: "border-amber-500 bg-amber-50 text-amber-700" },
  { label: "Ei mashe ferot elo", value: formatTaka(dashboard.totalPaymentThisMonth),
    hint: "Payment entry",
    accent: "border-emerald-500 bg-emerald-50 text-emerald-700" },
];

  return (
    <main className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <section className="mx-auto w-full max-w-5xl">
        <AppHeader user={user} />

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => (
            <div
  key={card.label}
  className={`rounded-3xl border-t-4 bg-white p-6 shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-0.5 hover:shadow-md ${card.accent.split(" ")[0]}`}
>
  <p className="text-sm font-medium text-slate-500">{card.label}</p>
  <p className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
    {card.value}
  </p>
  <span className={`mt-3 inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${card.accent.split(" ").slice(1).join(" ")}`}>
    {card.hint}
  </span>
</div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Overdue customer (30+ din payment nai)
              </h2>
              <p className="mt-1 text-sm text-gray-600">
                Baki ache, kintu onekdin dhore ferot ashe ni — eder mone koriye din.
              </p>
            </div>
            <Link
              href="/customers"
              className="rounded-xl bg-green-700 px-5 py-3 font-semibold text-white transition hover:bg-green-800"
            >
              Customer manage korun
            </Link>
          </div>

          {dashboard.overdueCustomers.length === 0 ? (
            <p className="mt-6 rounded-2xl bg-green-50 p-6 text-center font-medium text-green-800">
              Alhamdulillah, ekhon keu overdue na. 🎉
            </p>
          ) : (
            <ul className="mt-6 space-y-3">
              {dashboard.overdueCustomers.map((customer) => (
                <li
                  key={customer.customerId}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-red-100 bg-red-50/50 p-4"
                >
                  <div>
                    <p className="font-semibold text-gray-900">{customer.name}</p>
                    <p className="mt-1 text-sm text-gray-600">
                      {customer.phone} · {customer.daysSinceLastPayment} din dhore payment nai
                    </p>
                    <p className="mt-1 text-sm font-semibold text-red-700">
                      Baki: {formatTaka(customer.currentBalance)}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={whatsAppReminderLink({
                        customerName: customer.name,
                        phone: customer.phone,
                        shopName: user.shopName,
                        currentBalance: customer.currentBalance,
                      })}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-xl bg-green-600 px-4 py-2 font-semibold text-white transition hover:bg-green-700"
                    >
                      WhatsApp reminder
                    </a>
                    <Link
                      href={`/customers/${customer.customerId}`}
                      className="rounded-xl border border-gray-300 bg-white px-4 py-2 font-medium text-gray-700 transition hover:bg-gray-100"
                    >
                      Khata
                    </Link>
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
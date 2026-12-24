import Link from "next/link";
import { redirect } from "next/navigation";
import AppFooter from "@/components/AppFooter";
import AppHeader from "@/components/AppHeader";
import MonthlyChart from "@/components/dashboard/MonthlyChart";
import PageHeader from "@/components/PageHeader";
import { getDashboardRequest, getMonthlyReportRequest } from "@/lib/api";
import { getCurrentUser, getToken } from "@/lib/auth";
import { formatTaka } from "@/lib/format";
import { whatsAppReminderLink } from "@/lib/whatsapp";

export const instant = false;

export default async function DashboardPage() {
  const [user, token] = await Promise.all([getCurrentUser(), getToken()]);
  if (!user || !token) redirect("/login");

  const [dashboard, monthlyReport] = await Promise.all([
    getDashboardRequest(token),
    getMonthlyReportRequest(token).catch(() => ({ months: [] })),
  ]);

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
    <>
      <AppHeader user={user} />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-10 pt-6 sm:px-6 sm:pt-8">

        <PageHeader
          title={`Assalamu alaikum, ${user.fullName.split(" ")[0]}!`}
          subtitle={`${user.shopName} — ajker hisab ek nojore.`}
          actions={
            <Link href="/customers/new" className="bb-btn-primary">
              + Notun customer
            </Link>
          }
        />

        <div className="bb-fade-up mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => (
            <div
  key={card.label}
  className={`rounded-3xl border-t-4 bg-white/95 p-6 shadow-[0_8px_24px_-12px_rgb(6_78_59/0.25)] ring-1 ring-emerald-100/80 transition hover:-translate-y-1 hover:shadow-[0_16px_32px_-12px_rgb(6_78_59/0.35)] ${card.accent.split(" ")[0]}`}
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

        <MonthlyChart report={monthlyReport} />

        <div className="bb-card bb-fade-up mt-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Overdue customer (30+ din payment nai)
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Baki ache, kintu onekdin dhore ferot ashe ni — eder mone koriye din.
              </p>
            </div>
            <Link
              href="/customers"
              className="bb-btn-primary px-5 py-3"
            >
              Customer manage korun
            </Link>
          </div>

          {dashboard.overdueCustomers.length === 0 ? (
            <p className="bb-empty mt-6 font-semibold text-emerald-800">
              Alhamdulillah, ekhon keu overdue na. 🎉
            </p>
          ) : (
            <ul className="mt-6 space-y-3">
              {dashboard.overdueCustomers.map((customer) => (
                <li
                  key={customer.customerId}
                  className="bb-row flex flex-wrap items-center justify-between gap-4 !border-red-100 bg-gradient-to-r from-red-50/80 to-white"
                >
                  <div>
                    <p className="font-bold text-slate-900">{customer.name}</p>
                    <p className="mt-1 text-sm text-slate-500">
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
                      className="bb-btn-whatsapp"
                    >
                      WhatsApp reminder
                    </a>
                    <Link
                      href={`/customers/${customer.customerId}`}
                      className="bb-btn-secondary"
                    >
                      Khata
                    </Link>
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

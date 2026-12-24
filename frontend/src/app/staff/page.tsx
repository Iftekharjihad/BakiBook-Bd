import { redirect } from "next/navigation";
import AppFooter from "@/components/AppFooter";
import AppHeader from "@/components/AppHeader";
import DeleteStaffButton from "@/components/staff/DeleteStaffButton";
import PageHeader from "@/components/PageHeader";
import StaffForm from "@/components/staff/StaffForm";
import { getStaffRequest } from "@/lib/api";
import { getCurrentUser, getToken } from "@/lib/auth";

export const instant = false;

function formatDate(date: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

export default async function StaffPage() {
  const [user, token] = await Promise.all([getCurrentUser(), getToken()]);
  if (!user || !token) redirect("/login");
  if (user.role === "Staff") redirect("/dashboard");

  const staff = await getStaffRequest(token);

  return (
    <>
      <AppHeader user={user} />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-10 pt-6 sm:px-6 sm:pt-8">

        <PageHeader
          title="Staff"
          subtitle="Kormochari-ra hisab rakhte parbe, kintu delete korte parbe na."
        />
        <div className="bb-fade-up mt-6 grid items-start gap-6 lg:grid-cols-[380px_1fr]">
          <div className="bb-card">
            <h2 className="text-lg font-bold text-slate-900">
              Notun staff add korun
            </h2>
            <p className="mb-4 mt-1 text-sm text-slate-500">
              Staff customer, baki ar product manage korte parbe — kintu delete
              korte parbe na.
            </p>
            <StaffForm />
          </div>

          <div className="bb-card">
            <h2 className="text-lg font-bold text-slate-900">Staff list</h2>
            <p className="mt-1 text-sm text-slate-500">
              Mot {staff.length} jon staff
            </p>

            {staff.length === 0 ? (
              <p className="bb-empty mt-6 text-slate-600">
                Ekhono kono staff nai. Baam pashe form diye add korun.
              </p>
            ) : (
              <ul className="mt-6 space-y-3">
                {staff.map((member) => (
                  <li
                    key={member.userId}
                    className="bb-row flex flex-wrap items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-blue-600 text-lg font-bold text-white shadow-sm">
                        {member.fullName.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">
                          {member.fullName}
                        </p>
                        <p className="mt-0.5 text-sm text-slate-500">
                          {member.email} · {formatDate(member.createdAtUtc)} theke
                        </p>
                        <span className="mt-2 inline-block rounded-full bg-sky-50 px-2.5 py-1 text-xs font-bold text-sky-700 ring-1 ring-sky-100">
                          Staff
                        </span>
                      </div>
                    </div>
                    <DeleteStaffButton
                      userId={member.userId}
                      fullName={member.fullName}
                    />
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

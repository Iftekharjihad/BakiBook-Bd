import Link from "next/link";
import { logoutAction } from "@/lib/actions/auth";
import type { CurrentUser } from "@/lib/api";

export default function AppHeader({ user }: { user: CurrentUser }) {
  return (
    <header className="overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-600 p-6 text-white shadow-lg shadow-emerald-900/20">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-xl font-black ring-1 ring-white/30">
            ৳
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-100">
              BakiBook BD
            </p>
            <h1 className="text-2xl font-bold">{user.shopName}</h1>
            <p className="mt-0.5 text-sm text-emerald-50/90">
              {user.fullName} · {user.email}
            </p>
          </div>
        </div>
        <form action={logoutAction}>
          <button
            type="submit"
            className="rounded-xl bg-white/10 px-4 py-2 font-medium ring-1 ring-white/30 transition hover:bg-white/20"
          >
            Logout
          </button>
        </form>
      </div>

      <nav className="mt-5 flex gap-2">
        <Link
          href="/dashboard"
          className="rounded-full bg-white px-4 py-2 font-semibold text-emerald-800 shadow-sm transition hover:bg-emerald-50"
        >
          Dashboard
        </Link>
        <Link
          href="/customers"
          className="rounded-full bg-white/10 px-4 py-2 font-semibold text-white ring-1 ring-white/30 transition hover:bg-white/20"
        >
          Customers
        </Link>
      </nav>
    </header>
  );
}
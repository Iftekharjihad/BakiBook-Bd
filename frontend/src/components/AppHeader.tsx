"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { logoutAction } from "@/lib/actions/auth";
import type { CurrentUser } from "@/lib/api";

const NAV_ITEMS = [
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: (
      <path d="M4 5a1 1 0 0 1 1-1h4v7H4V5Zm10-1h5a1 1 0 0 1 1 1v4h-6V4ZM4 13h5v7H5a1 1 0 0 1-1-1v-6Zm10-2h6v8a1 1 0 0 1-1 1h-5v-9Z" />
    ),
  },
  {
    href: "/customers",
    label: "Customers",
    icon: (
      <path d="M8.5 11a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7Zm7.53-1.04a3 3 0 1 0-2.4-4.9 4.5 4.5 0 0 1 0 6.36c.66.66 1.5 1.1 2.4 1.26v-2.72ZM8.5 13c-3.59 0-6.5 1.79-6.5 4v3h13v-3c0-2.21-2.91-4-6.5-4Zm9.03.16c1.46.6 2.47 1.6 2.47 2.84v2h-3.5v-1c0-1.47-.36-2.8-1.03-3.94.71.2 1.4.56 2.06 1.1Z" />
    ),
  },
  {
    href: "/products",
    label: "Products",
    icon: (
      <path d="M12 2 3 6.5v11L12 22l9-4.5v-11L12 2Zm0 2.3 6.9 3.45L12 11.2 5.1 7.75 12 4.3ZM5 9.55l6 3v7.15l-6-3V9.55Zm8 10.15v-7.15l6-3v7.15l-6 3Z" />
    ),
  },
  {
    href: "/staff",
    label: "Staff",
    icon: (
      <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0 2c-4.42 0-8 2.24-8 5v3h16v-3c0-2.76-3.58-5-8-5Z" />
    ),
  },
];

export default function AppHeader({ user }: { user: CurrentUser }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const isStaff = user.role === "Staff";
  const items = NAV_ITEMS.filter((item) => item.href !== "/staff" || !isStaff);

  function isActive(href: string) {
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  const roleBadge = (
    <span
      className={`rounded-full px-2 py-0.5 text-[11px] font-bold ring-1 ${
        isStaff
          ? "bg-sky-50 text-sky-700 ring-sky-200"
          : "bg-amber-50 text-amber-700 ring-amber-200"
      }`}
    >
      {isStaff ? "Staff" : "Owner"}
    </span>
  );

  return (
    <header className="bb-no-print sticky top-0 z-50 border-b border-emerald-900/10 bg-white/85 shadow-[0_4px_24px_-12px_rgb(6_78_59/0.35)] backdrop-blur-xl">
      <div className="h-1 bg-gradient-to-r from-emerald-700 via-teal-500 to-amber-400" />
      <div className="mx-auto flex w-full max-w-6xl items-center gap-3 px-4 py-3 sm:gap-5 sm:px-6">
        <Link href="/dashboard" className="flex shrink-0 items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-600 text-xl font-black text-white shadow-[0_6px_16px_-6px_rgb(5_150_105/0.7)] ring-1 ring-emerald-700/30">
            ৳
          </span>
          <span className="leading-tight">
            <span className="block text-base font-extrabold tracking-tight text-slate-900">
              BakiBook <span className="text-emerald-700">BD</span>
            </span>
            <span className="block max-w-[150px] truncate text-xs font-medium text-slate-500 sm:max-w-[220px]">
              {user.shopName}
            </span>
          </span>
        </Link>

        <nav className="ml-2 hidden items-center gap-1 rounded-full bg-emerald-50/80 p-1 ring-1 ring-emerald-100 md:flex">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold transition ${
                isActive(item.href)
                  ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-[0_4px_12px_-4px_rgb(5_150_105/0.7)]"
                  : "text-slate-600 hover:bg-white hover:text-emerald-800"
              }`}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                {item.icon}
              </svg>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <div className="hidden items-center gap-2.5 lg:flex">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-emerald-700 text-sm font-bold text-white">
              {user.fullName.charAt(0).toUpperCase()}
            </span>
            <span className="leading-tight">
              <span className="flex items-center gap-1.5 text-sm font-bold text-slate-800">
                {user.fullName}
                {roleBadge}
              </span>
              <span className="block max-w-[200px] truncate text-xs text-slate-500">
                {user.email}
              </span>
            </span>
          </div>

          <form action={logoutAction} className="hidden md:block">
            <button
              type="submit"
              className="flex items-center gap-1.5 rounded-xl border-[1.5px] border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                <path d="M10 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h4v-2H6V5h4V3Zm9.71 7.29-4-4a1 1 0 0 0-1.7.71v3H9a1 1 0 1 0 0 2h5v3a1 1 0 0 0 1.71.71l4-4a1 1 0 0 0 0-1.42Z" />
              </svg>
              Logout
            </button>
          </form>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label="Menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl border-[1.5px] border-slate-200 bg-white text-slate-700 transition hover:bg-emerald-50 md:hidden"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
              {menuOpen ? (
                <path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41Z" />
              ) : (
                <path d="M3 6h18v2H3V6Zm0 5h18v2H3v-2Zm0 5h18v2H3v-2Z" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-emerald-900/10 bg-white/95 px-4 pb-4 pt-2 backdrop-blur-xl md:hidden">
          <div className="flex items-center gap-2.5 px-1 py-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-emerald-700 text-sm font-bold text-white">
              {user.fullName.charAt(0).toUpperCase()}
            </span>
            <span className="leading-tight">
              <span className="flex items-center gap-1.5 text-sm font-bold text-slate-800">
                {user.fullName}
                {roleBadge}
              </span>
              <span className="block text-xs text-slate-500">{user.email}</span>
            </span>
          </div>
          <nav className="mt-1 grid gap-1">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 font-semibold transition ${
                  isActive(item.href)
                    ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white"
                    : "text-slate-700 hover:bg-emerald-50"
                }`}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                  {item.icon}
                </svg>
                {item.label}
              </Link>
            ))}
          </nav>
          <form action={logoutAction} className="mt-2">
            <button
              type="submit"
              className="w-full rounded-xl border-[1.5px] border-slate-200 bg-white px-3.5 py-2.5 text-left font-semibold text-slate-700 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700"
            >
              Logout
            </button>
          </form>
        </div>
      )}
    </header>
  );
}

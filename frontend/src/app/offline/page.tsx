import Link from "next/link";

export const instant = false;

export default function OfflinePage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <section className="bb-card bb-fade-up w-full max-w-md !p-9 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-600 to-teal-600 text-2xl font-black text-white shadow-[0_10px_20px_-8px_rgb(5_150_105/0.7)]">
          ৳
        </div>
        <h1 className="mt-5 text-2xl font-bold text-slate-900">
          Internet nai ekhon
        </h1>
        <p className="mt-2 text-slate-600">
          BakiBook BD cholte internet lage. Connection fire ele abar try korun —
          apnar hisab server-e safe ache.
        </p>
        <Link
          href="/dashboard"
          className="bb-btn-primary mt-6 w-full py-3"
        >
          Abar try korun
        </Link>
      </section>
    </main>
  );
}

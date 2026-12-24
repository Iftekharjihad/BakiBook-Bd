import type { ReactNode } from "react";

const FEATURES = [
  {
    title: "Customer-er baki ek jaygay",
    text: "Ke koto baki nilo, koto ferot dilo — shob hisab porishkar.",
  },
  {
    title: "WhatsApp-e reminder",
    text: "Ek tap-e customer-ke baki mone koriye din, SMS khoroch charai.",
  },
  {
    title: "Dashboard ar report",
    text: "Mot baki, overdue customer ar masher hisab ek nojore.",
  },
];

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 shrink-0 text-emerald-300" aria-hidden="true">
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-1.2 14.2-4-4 1.42-1.42 2.58 2.58 5.78-5.78 1.42 1.42-7.2 7.2Z" />
    </svg>
  );
}

export default function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <main className="flex min-h-screen w-full">
      {/* Baam pashe branding panel — boro screen-e */}
      <aside className="relative hidden w-[46%] overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-800 to-teal-700 text-white lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "radial-gradient(rgb(255 255 255 / 0.35) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
          }}
        />
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-teal-400/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-amber-400/20 blur-3xl" />
        <div className="pointer-events-none absolute right-10 top-1/3 select-none text-[220px] font-black leading-none text-white/5">
          ৳
        </div>

        <div className="relative flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-2xl font-black ring-1 ring-white/40 backdrop-blur">
            ৳
          </span>
          <span className="text-xl font-extrabold tracking-tight">
            BakiBook <span className="text-emerald-300">BD</span>
          </span>
        </div>

        <div className="relative max-w-md">
          <h2 className="text-4xl font-extrabold leading-tight tracking-tight">
            Kagojer khata ekhon
            <span className="block bg-gradient-to-r from-emerald-300 to-amber-300 bg-clip-text text-transparent">
              apnar phone-e
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-emerald-50/90">
            Mudir dokan, pharmacy ba jekono choto dokaner baki hisab — hariye
            jawar bhoy nai, bhul bojhabujhi nai.
          </p>

          <ul className="mt-8 space-y-4">
            {FEATURES.map((feature) => (
              <li key={feature.title} className="flex gap-3">
                <CheckIcon />
                <span>
                  <span className="block font-bold">{feature.title}</span>
                  <span className="mt-0.5 block text-sm text-emerald-50/85">
                    {feature.text}
                  </span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex gap-3">
            <div className="rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/20 backdrop-blur">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-200">
                Mot baki
              </p>
              <p className="mt-0.5 text-xl font-extrabold">৳ ১২,৪৫০</p>
            </div>
            <div className="rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/20 backdrop-blur">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-200">
                Ei mashe ferot
              </p>
              <p className="mt-0.5 text-xl font-extrabold text-emerald-300">৳ ৮,২০০</p>
            </div>
          </div>
        </div>

        <p className="relative text-sm text-emerald-100/70">
          Choto dokaner jonno toiri — shohoj, nirapod, free.
        </p>
      </aside>

      {/* Dan pashe form */}
      <section className="relative flex flex-1 flex-col items-center justify-center px-4 py-8 sm:px-8">
        {/* Mobile-e upore choto branding banner */}
        <div className="bb-fade-up mb-6 flex w-full max-w-md items-center gap-3 rounded-3xl bg-gradient-to-br from-emerald-800 to-teal-700 p-5 text-white shadow-[0_16px_32px_-16px_rgb(6_78_59/0.6)] lg:hidden">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-2xl font-black ring-1 ring-white/40">
            ৳
          </span>
          <span>
            <span className="block text-lg font-extrabold tracking-tight">
              BakiBook <span className="text-emerald-300">BD</span>
            </span>
            <span className="block text-sm text-emerald-50/90">
              Kagojer khata ekhon apnar phone-e
            </span>
          </span>
        </div>

        <div className="bb-fade-up w-full max-w-md rounded-[1.75rem] bg-white/95 p-7 shadow-[0_24px_48px_-20px_rgb(6_78_59/0.35)] ring-1 ring-emerald-100 backdrop-blur sm:p-9">
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-[1.7rem]">
            {title}
          </h1>
          <p className="mb-7 mt-2 text-slate-500">{subtitle}</p>
          {children}
          {footer}
        </div>

        <p className="mt-6 text-center text-sm text-slate-400">
          BakiBook BD — choto dokaner digital baki khata
        </p>
      </section>
    </main>
  );
}

export default function AppFooter() {
  return (
    <footer className="bb-no-print mx-auto w-full max-w-6xl px-4 pb-8 pt-2 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-emerald-900/10 pt-5 text-sm text-slate-500">
        <p className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-600 to-teal-600 text-xs font-black text-white">
            ৳
          </span>
          <span>
            <span className="font-bold text-slate-700">BakiBook BD</span> — kagojer
            khata ekhon phone-e
          </span>
        </p>
        <p>Choto dokaner digital baki khata</p>
      </div>
    </footer>
  );
}

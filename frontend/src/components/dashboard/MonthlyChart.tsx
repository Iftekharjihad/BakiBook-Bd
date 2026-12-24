import type { MonthlyReport } from "@/lib/api";
import { formatTaka } from "@/lib/format";

export default function MonthlyChart({ report }: { report: MonthlyReport }) {
  const months = report.months;
  const max = Math.max(
    0,
    ...months.flatMap((month) => [month.totalCredit, month.totalPayment])
  );
  const allZero = max <= 0;

  return (
    <div className="bb-card bb-fade-up mt-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Shesh 6 masher hisab
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Proti mashe koto baki gelo ar koto ferot elo.
          </p>
        </div>
        <div className="flex items-center gap-4 text-sm font-medium text-slate-600">
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded bg-gradient-to-t from-red-500 to-amber-400" />
            Baki
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded bg-gradient-to-t from-emerald-600 to-teal-400" />
            Payment
          </span>
        </div>
      </div>

      {allZero ? (
        <p className="bb-empty mt-6 text-slate-600">
          Ekhono kono len-den nai — entry dile ekhane chart dekhabe.
        </p>
      ) : (
        <div className="mt-6 overflow-x-auto">
          <div className="flex min-w-[560px] items-end justify-between gap-2 sm:gap-4">
            {months.map((month) => {
              const creditHeight = Math.max(
                month.totalCredit > 0 ? 4 : 0,
                Math.round((month.totalCredit / max) * 160)
              );
              const paymentHeight = Math.max(
                month.totalPayment > 0 ? 4 : 0,
                Math.round((month.totalPayment / max) * 160)
              );
              return (
                <div
                  key={month.month}
                  className="flex flex-1 flex-col items-center gap-2"
                >
                  <div className="flex h-52 items-end gap-1.5">
                    <div className="flex w-10 flex-col items-center justify-end gap-1 sm:w-12">
                      <span className="text-[11px] font-bold leading-tight text-red-700">
                        {formatTaka(month.totalCredit)}
                      </span>
                      <div
                        title={`Baki: ${formatTaka(month.totalCredit)}`}
                        className="w-full rounded-t-xl bg-gradient-to-t from-red-500 to-amber-400 shadow-[0_4px_10px_-4px_rgb(239_68_68/0.6)] transition-all hover:brightness-110"
                        style={{ height: `${creditHeight}px` }}
                      />
                    </div>
                    <div className="flex w-10 flex-col items-center justify-end gap-1 sm:w-12">
                      <span className="text-[11px] font-bold leading-tight text-emerald-700">
                        {formatTaka(month.totalPayment)}
                      </span>
                      <div
                        title={`Payment: ${formatTaka(month.totalPayment)}`}
                        className="w-full rounded-t-xl bg-gradient-to-t from-emerald-600 to-teal-400 shadow-[0_4px_10px_-4px_rgb(5_150_105/0.6)] transition-all hover:brightness-110"
                        style={{ height: `${paymentHeight}px` }}
                      />
                    </div>
                  </div>
                  <p className="border-t border-slate-200 pt-2 text-center text-xs font-semibold text-slate-600">
                    {month.monthLabel}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

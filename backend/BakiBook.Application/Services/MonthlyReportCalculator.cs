using BakiBook.Application.DTOs.Reports;
using BakiBook.Domain.Entities;
using BakiBook.Domain.Enums;
using System.Globalization;

namespace BakiBook.Application.Services;

public static class MonthlyReportCalculator
{
    // Shesh N mash (current mash shoho), purono theke notun order-e.
    // Jekhane entry nai, sekhane 0 boshe (zero-fill).
    public static IReadOnlyList<MonthlyReportItemDto> Calculate(
        IReadOnlyList<LedgerEntry> entries, DateOnly today, int months = 6)
    {
        if (months <= 0)
            throw new ArgumentOutOfRangeException(
                nameof(months), "Months 0-er cheye beshi hote hobe.");

        var firstMonth = new DateOnly(today.Year, today.Month, 1)
            .AddMonths(-(months - 1));

        var result = new List<MonthlyReportItemDto>();

        for (var i = 0; i < months; i++)
        {
            var month = firstMonth.AddMonths(i);

            var monthEntries = entries.Where(e =>
                !e.IsDeleted &&
                e.EntryDate.Year == month.Year &&
                e.EntryDate.Month == month.Month);

            result.Add(new MonthlyReportItemDto
            {
                Month = month.ToString("yyyy-MM", CultureInfo.InvariantCulture),
                MonthLabel = month.ToString("MMM yyyy", CultureInfo.InvariantCulture),
                TotalCredit = monthEntries
                    .Where(e => e.Type == LedgerEntryType.Credit)
                    .Sum(e => e.Amount),
                TotalPayment = monthEntries
                    .Where(e => e.Type == LedgerEntryType.Payment)
                    .Sum(e => e.Amount)
            });
        }

        return result;
    }
}

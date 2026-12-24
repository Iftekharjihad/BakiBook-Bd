using BakiBook.Application.Services;
using BakiBook.Domain.Entities;
using BakiBook.Domain.Enums;

namespace BakiBook.Tests;

public class MonthlyReportCalculatorTests
{
    private static readonly DateOnly Today = new(2026, 12, 24);

    private static LedgerEntry Entry(
        LedgerEntryType type, decimal amount, int year, int month, int day)
    {
        return LedgerEntry.Create(
            Guid.NewGuid(), "owner-1", type, amount, null,
            new DateOnly(year, month, day));
    }

    [Fact]
    public void Report_HasSixMonths_OldestFirst_EndingCurrentMonth()
    {
        var report = MonthlyReportCalculator.Calculate([], Today);

        Assert.Equal(6, report.Count);
        Assert.Equal("2026-07", report[0].Month);
        Assert.Equal("Jul 2026", report[0].MonthLabel);
        Assert.Equal("2026-12", report[5].Month);
        Assert.Equal("Dec 2026", report[5].MonthLabel);
    }

    [Fact]
    public void Report_ZeroFillsMonthsWithoutEntries()
    {
        var entries = new[] { Entry(LedgerEntryType.Credit, 500, 2026, 12, 10) };

        var report = MonthlyReportCalculator.Calculate(entries, Today);

        Assert.All(report.Take(5), month =>
        {
            Assert.Equal(0, month.TotalCredit);
            Assert.Equal(0, month.TotalPayment);
        });
        Assert.Equal(500, report[5].TotalCredit);
        Assert.Equal(0, report[5].TotalPayment);
    }

    [Fact]
    public void Report_SumsCreditAndPaymentPerMonth()
    {
        var entries = new[]
        {
            Entry(LedgerEntryType.Credit, 500, 2026, 11, 5),
            Entry(LedgerEntryType.Credit, 300, 2026, 11, 20),
            Entry(LedgerEntryType.Payment, 200, 2026, 11, 25),
            Entry(LedgerEntryType.Payment, 100, 2026, 12, 1)
        };

        var report = MonthlyReportCalculator.Calculate(entries, Today);

        var november = report.Single(m => m.Month == "2026-11");
        Assert.Equal(800, november.TotalCredit);
        Assert.Equal(200, november.TotalPayment);

        var december = report.Single(m => m.Month == "2026-12");
        Assert.Equal(0, december.TotalCredit);
        Assert.Equal(100, december.TotalPayment);
    }

    [Fact]
    public void Report_IgnoresDeletedEntries()
    {
        var deleted = Entry(LedgerEntryType.Credit, 999, 2026, 12, 10);
        deleted.MarkDeleted();

        var report = MonthlyReportCalculator.Calculate(new[] { deleted }, Today);

        Assert.All(report, month => Assert.Equal(0, month.TotalCredit));
    }

    [Fact]
    public void Report_ExcludesEntriesOutsideWindow()
    {
        var entries = new[]
        {
            // Window shuru 2026-07 theke, tai June-er entry bad.
            Entry(LedgerEntryType.Credit, 700, 2026, 6, 30),
            Entry(LedgerEntryType.Credit, 400, 2026, 7, 1),
            // Future month-er entry-o bad.
            Entry(LedgerEntryType.Payment, 900, 2027, 1, 5)
        };

        var report = MonthlyReportCalculator.Calculate(entries, Today);

        Assert.Equal(400, report.Sum(m => m.TotalCredit));
        Assert.Equal(0, report.Sum(m => m.TotalPayment));
    }

    [Fact]
    public void Report_CrossesYearBoundary()
    {
        var report = MonthlyReportCalculator.Calculate(
            [], new DateOnly(2027, 2, 10), months: 3);

        Assert.Equal("2026-12", report[0].Month);
        Assert.Equal("Dec 2026", report[0].MonthLabel);
        Assert.Equal("2027-02", report[2].Month);
        Assert.Equal("Feb 2027", report[2].MonthLabel);
    }
}

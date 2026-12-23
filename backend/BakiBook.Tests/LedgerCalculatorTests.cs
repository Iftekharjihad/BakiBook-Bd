using BakiBook.Application.Services;
using BakiBook.Domain.Entities;
using BakiBook.Domain.Enums;

namespace BakiBook.Tests;

public class LedgerCalculatorTests
{
    private static LedgerEntry Entry(LedgerEntryType type, decimal amount)
    {
        return LedgerEntry.Create(
            Guid.NewGuid(), "owner-1", type, amount, null,
            DateOnly.FromDateTime(DateTime.UtcNow));
    }

    [Fact]
    public void Balance_IsOpeningPlusCreditMinusPayment()
    {
        var entries = new[]
        {
            Entry(LedgerEntryType.Credit, 500),
            Entry(LedgerEntryType.Credit, 300),
            Entry(LedgerEntryType.Payment, 200)
        };

        var balance = LedgerCalculator.CalculateBalance(1500, entries);

        Assert.Equal(2100, balance);
    }

    [Fact]
    public void Balance_IsZero_WhenFullyPaid()
    {
        var entries = new[] { Entry(LedgerEntryType.Payment, 1500) };

        var balance = LedgerCalculator.CalculateBalance(1500, entries);

        Assert.Equal(0, balance);
    }

    [Fact]
    public void Balance_IgnoresDeletedEntries()
    {
        var deleted = Entry(LedgerEntryType.Credit, 999);
        deleted.MarkDeleted();

        var balance = LedgerCalculator.CalculateBalance(100, new[] { deleted });

        Assert.Equal(100, balance);
    }
}
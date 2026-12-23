using BakiBook.Domain.Entities;
using BakiBook.Domain.Enums;

namespace BakiBook.Application.Services;

public static class LedgerCalculator
{
    public static decimal CalculateBalance(
        decimal openingDue, IEnumerable<LedgerEntry> entries)
    {
        var balance = openingDue;

        foreach (var entry in entries.Where(e => !e.IsDeleted))
        {
            balance += entry.Type == LedgerEntryType.Credit
                ? entry.Amount
                : -entry.Amount;
        }

        return balance;
    }
}
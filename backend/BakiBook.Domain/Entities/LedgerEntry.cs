using BakiBook.Domain.Enums;

namespace BakiBook.Domain.Entities;

public class LedgerEntry
{
    private LedgerEntry() { } // EF Core-er jonno

    public Guid Id { get; private set; }
    public Guid CustomerId { get; private set; }
    public string OwnerId { get; private set; } = string.Empty;
    public LedgerEntryType Type { get; private set; }
    public decimal Amount { get; private set; }
    public string? Note { get; private set; }
    public DateOnly EntryDate { get; private set; }
    public bool IsDeleted { get; private set; }
    public DateTime CreatedAtUtc { get; private set; }

    public static LedgerEntry Create(
        Guid customerId,
        string ownerId,
        LedgerEntryType type,
        decimal amount,
        string? note,
        DateOnly entryDate)
    {
        return new LedgerEntry
        {
            Id = Guid.NewGuid(),
            CustomerId = customerId,
            OwnerId = ownerId,
            Type = type,
            Amount = amount,
            Note = string.IsNullOrWhiteSpace(note) ? null : note.Trim(),
            EntryDate = entryDate,
            CreatedAtUtc = DateTime.UtcNow
        };
    }

    public void MarkDeleted()
    {
        IsDeleted = true;
    }
}
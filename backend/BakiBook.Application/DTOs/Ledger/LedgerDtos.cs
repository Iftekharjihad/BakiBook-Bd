namespace BakiBook.Application.DTOs.Ledger;

public class CreateLedgerEntryRequest
{
    public string Type { get; set; } = string.Empty; // "Credit" ba "Payment"
    public decimal Amount { get; set; }
    public string? Note { get; set; }
    public DateOnly EntryDate { get; set; }
}

public class LedgerEntryDto
{
    public Guid Id { get; set; }
    public Guid CustomerId { get; set; }
    public string Type { get; set; } = string.Empty;
    public decimal Amount { get; set; }
    public string? Note { get; set; }
    public DateOnly EntryDate { get; set; }
    public DateTime CreatedAtUtc { get; set; }
}

public class CustomerLedgerDto
{
    public Guid CustomerId { get; set; }
    public string CustomerName { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public decimal OpeningDue { get; set; }
    public decimal TotalCredit { get; set; }
    public decimal TotalPayment { get; set; }
    public decimal CurrentBalance { get; set; }
    public IReadOnlyList<LedgerEntryDto> Entries { get; set; } = [];
}

public class CreateLedgerEntryResponse
{
    public LedgerEntryDto Entry { get; set; } = new();
    public decimal CurrentBalance { get; set; }
}
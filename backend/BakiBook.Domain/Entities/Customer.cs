namespace BakiBook.Domain.Entities;

public class Customer
{
    private Customer() { } // EF Core-er jonno

    public Guid Id { get; private set; }
    public string OwnerId { get; private set; } = string.Empty;
    public string Name { get; private set; } = string.Empty;
    public string Phone { get; private set; } = string.Empty;
    public string? Address { get; private set; }
    public decimal OpeningDue { get; private set; }
    public bool IsDeleted { get; private set; }
    public DateTime CreatedAtUtc { get; private set; }
    public DateTime UpdatedAtUtc { get; private set; }

    public static Customer Create(
        string ownerId, string name, string phone, string? address, decimal openingDue)
    {
        var now = DateTime.UtcNow;
        return new Customer
        {
            Id = Guid.NewGuid(),
            OwnerId = ownerId,
            Name = name.Trim(),
            Phone = phone.Trim(),
            Address = NormalizeAddress(address),
            OpeningDue = openingDue,
            CreatedAtUtc = now,
            UpdatedAtUtc = now
        };
    }

    public void Update(string name, string phone, string? address, decimal openingDue)
    {
        Name = name.Trim();
        Phone = phone.Trim();
        Address = NormalizeAddress(address);
        OpeningDue = openingDue;
        UpdatedAtUtc = DateTime.UtcNow;
    }

    public void MarkDeleted()
    {
        IsDeleted = true;
        UpdatedAtUtc = DateTime.UtcNow;
    }

    private static string? NormalizeAddress(string? address)
    {
        return string.IsNullOrWhiteSpace(address) ? null : address.Trim();
    }
}
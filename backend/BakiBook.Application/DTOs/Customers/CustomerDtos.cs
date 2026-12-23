namespace BakiBook.Application.DTOs.Customers;

public interface ICustomerRequest
{
    string Name { get; set; }
    string Phone { get; set; }
    string? Address { get; set; }
    decimal OpeningDue { get; set; }
}

public class CreateCustomerRequest : ICustomerRequest
{
    public string Name { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public string? Address { get; set; }
    public decimal OpeningDue { get; set; }
}

public class UpdateCustomerRequest : ICustomerRequest
{
    public string Name { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public string? Address { get; set; }
    public decimal OpeningDue { get; set; }
}

public class CustomerDto
{
    public Guid Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public decimal CurrentBalance { get; set; }
    public string? Address { get; set; }
    public decimal OpeningDue { get; set; }
    public DateTime CreatedAtUtc { get; set; }
    public DateTime UpdatedAtUtc { get; set; }
}
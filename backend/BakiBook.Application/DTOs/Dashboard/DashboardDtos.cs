namespace BakiBook.Application.DTOs.Dashboard;

public class DashboardDto
{
    public int TotalCustomers { get; set; }
    public int CustomersWithDue { get; set; }
    public decimal TotalOutstanding { get; set; }
    public decimal TotalCreditThisMonth { get; set; }
    public decimal TotalPaymentThisMonth { get; set; }
    public IReadOnlyList<OverdueCustomerDto> OverdueCustomers { get; set; } = [];
}

public class OverdueCustomerDto
{
    public Guid CustomerId { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public decimal CurrentBalance { get; set; }
    public DateOnly? LastPaymentDate { get; set; }
    public int DaysSinceLastPayment { get; set; }
}
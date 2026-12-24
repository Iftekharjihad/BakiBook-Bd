namespace BakiBook.Application.DTOs.Reports;

public class MonthlyReportItemDto
{
    public string Month { get; set; } = string.Empty;       // "yyyy-MM"
    public string MonthLabel { get; set; } = string.Empty;  // jemon: "Dec 2026"
    public decimal TotalCredit { get; set; }
    public decimal TotalPayment { get; set; }
}

public class MonthlyReportDto
{
    public IReadOnlyList<MonthlyReportItemDto> Months { get; set; } = [];
}

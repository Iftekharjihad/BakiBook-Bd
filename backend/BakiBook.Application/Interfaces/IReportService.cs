using BakiBook.Application.DTOs.Reports;

namespace BakiBook.Application.Interfaces;

public interface IReportService
{
    Task<MonthlyReportDto> GetMonthlyReportAsync(string ownerId);
}

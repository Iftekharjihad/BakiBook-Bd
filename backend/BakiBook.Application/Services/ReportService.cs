using BakiBook.Application.DTOs.Reports;
using BakiBook.Application.Interfaces;

namespace BakiBook.Application.Services;

public class ReportService : IReportService
{
    private readonly ILedgerRepository _ledgerRepository;

    public ReportService(ILedgerRepository ledgerRepository)
    {
        _ledgerRepository = ledgerRepository;
    }

    public async Task<MonthlyReportDto> GetMonthlyReportAsync(string ownerId)
    {
        // Bangladesh time (UTC+6), DashboardService-er motoi.
        var today = DateOnly.FromDateTime(DateTime.UtcNow.AddHours(6));

        var entries = await _ledgerRepository.GetAllByOwnerAsync(ownerId);

        return new MonthlyReportDto
        {
            Months = MonthlyReportCalculator.Calculate(entries, today)
        };
    }
}

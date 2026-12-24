using BakiBook.Application.DTOs.Reports;
using BakiBook.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace BakiBook.Api.Controllers;

[Authorize]
[ApiController]
[Route("api/reports")]
public class ReportsController : ControllerBase
{
    private readonly IReportService _reportService;

    public ReportsController(IReportService reportService)
    {
        _reportService = reportService;
    }

    private string OwnerId => User.ShopOwnerId();

    [HttpGet("monthly")]
    public async Task<ActionResult<MonthlyReportDto>> GetMonthly()
    {
        var report = await _reportService.GetMonthlyReportAsync(OwnerId);
        return Ok(report);
    }
}

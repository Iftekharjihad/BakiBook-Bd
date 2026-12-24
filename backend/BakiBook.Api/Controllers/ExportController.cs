using BakiBook.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace BakiBook.Api.Controllers;

[Authorize]
[ApiController]
public class ExportController : ControllerBase
{
    private readonly IExportService _exportService;

    public ExportController(IExportService exportService)
    {
        _exportService = exportService;
    }

    private string OwnerId => User.ShopOwnerId();

    [HttpGet("api/export/customers.csv")]
    public async Task<IActionResult> ExportCustomers()
    {
        var (fileName, content) = await _exportService.GetCustomersCsvAsync(OwnerId);
        return File(content, "text/csv; charset=utf-8", fileName);
    }

    [HttpGet("api/customers/{customerId:guid}/ledger.csv")]
    public async Task<IActionResult> ExportCustomerLedger(Guid customerId)
    {
        var (fileName, content) = await _exportService
            .GetCustomerLedgerCsvAsync(OwnerId, customerId);
        return File(content, "text/csv; charset=utf-8", fileName);
    }
}

using BakiBook.Application.DTOs.Ledger;
using BakiBook.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace BakiBook.Api.Controllers;

[Authorize]
[ApiController]
public class LedgerController : ControllerBase
{
    private readonly ILedgerService _ledgerService;

    public LedgerController(ILedgerService ledgerService)
    {
        _ledgerService = ledgerService;
    }

    private string OwnerId =>
        User.FindFirstValue(ClaimTypes.NameIdentifier)
        ?? User.FindFirstValue("sub")
        ?? throw new UnauthorizedAccessException("Login kora nai.");

    [HttpGet("api/customers/{customerId:guid}/ledger")]
    public async Task<ActionResult<CustomerLedgerDto>> GetCustomerLedger(Guid customerId)
    {
        var ledger = await _ledgerService.GetCustomerLedgerAsync(OwnerId, customerId);
        return Ok(ledger);
    }

    [HttpPost("api/customers/{customerId:guid}/ledger/entries")]
    public async Task<ActionResult<CreateLedgerEntryResponse>> CreateEntry(
        Guid customerId, CreateLedgerEntryRequest request)
    {
        var response = await _ledgerService.CreateEntryAsync(OwnerId, customerId, request);
        return Ok(response);
    }

    [HttpDelete("api/ledger/entries/{entryId:guid}")]
    public async Task<IActionResult> DeleteEntry(Guid entryId)
    {
        await _ledgerService.DeleteEntryAsync(OwnerId, entryId);
        return NoContent();
    }
}
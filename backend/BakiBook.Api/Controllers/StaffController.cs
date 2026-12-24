using BakiBook.Application.DTOs.Staff;
using BakiBook.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace BakiBook.Api.Controllers;

[Authorize]
[ApiController]
[Route("api/staff")]
public class StaffController : ControllerBase
{
    private readonly IStaffService _staffService;

    public StaffController(IStaffService staffService)
    {
        _staffService = staffService;
    }

    private string Role =>
        User.FindFirstValue(ClaimTypes.Role)
        ?? User.FindFirstValue("role")
        ?? "Owner";

    private string OwnerId =>
        User.FindFirstValue("shopOwnerId")
        ?? User.FindFirstValue(ClaimTypes.NameIdentifier)
        ?? User.FindFirstValue("sub")
        ?? throw new UnauthorizedAccessException("Login kora nai.");

    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<StaffDto>>> GetStaff()
    {
        if (Role == "Staff")
            return Forbid();

        var staff = await _staffService.GetStaffAsync(OwnerId);
        return Ok(staff);
    }

    [HttpPost]
    public async Task<ActionResult<StaffDto>> CreateStaff(CreateStaffRequest request)
    {
        if (Role == "Staff")
            return Forbid();

        var staff = await _staffService.CreateStaffAsync(OwnerId, request);
        return CreatedAtAction(nameof(GetStaff), staff);
    }

    [HttpDelete("{staffId}")]
    public async Task<IActionResult> DeleteStaff(string staffId)
    {
        if (Role == "Staff")
            return Forbid();

        await _staffService.DeleteStaffAsync(OwnerId, staffId);
        return NoContent();
    }
}

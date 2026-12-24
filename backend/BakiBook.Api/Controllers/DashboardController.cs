using BakiBook.Application.DTOs.Dashboard;
using BakiBook.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace BakiBook.Api.Controllers;

[Authorize]
[ApiController]
[Route("api/dashboard")]
public class DashboardController : ControllerBase
{
    private readonly IDashboardService _dashboardService;

    public DashboardController(IDashboardService dashboardService)
    {
        _dashboardService = dashboardService;
    }

    // Staff holeo dokan-er data-i dekhbe: shopOwnerId claim-e malik-er Id thake.
    private string OwnerId => User.ShopOwnerId();

    [HttpGet]
    public async Task<ActionResult<DashboardDto>> GetDashboard()
    {
        var dashboard = await _dashboardService.GetDashboardAsync(OwnerId);
        return Ok(dashboard);
    }
}
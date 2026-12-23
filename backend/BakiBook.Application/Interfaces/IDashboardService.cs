using BakiBook.Application.DTOs.Dashboard;

namespace BakiBook.Application.Interfaces;

public interface IDashboardService
{
    Task<DashboardDto> GetDashboardAsync(string ownerId);
}
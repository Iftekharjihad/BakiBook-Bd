using BakiBook.Application.DTOs.Staff;

namespace BakiBook.Application.Interfaces;

public interface IStaffService
{
    Task<IReadOnlyList<StaffDto>> GetStaffAsync(string ownerId);
    Task<StaffDto> CreateStaffAsync(string ownerId, CreateStaffRequest request);
    Task DeleteStaffAsync(string ownerId, string staffId);
}

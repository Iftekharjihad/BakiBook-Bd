using BakiBook.Application.DTOs.Staff;
using BakiBook.Application.Interfaces;
using FluentValidation;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace BakiBook.Infrastructure.Identity;

public class StaffService : IStaffService
{
    private readonly UserManager<ApplicationUser> _userManager;
    private readonly IValidator<CreateStaffRequest> _createStaffValidator;

    public StaffService(
        UserManager<ApplicationUser> userManager,
        IValidator<CreateStaffRequest> createStaffValidator)
    {
        _userManager = userManager;
        _createStaffValidator = createStaffValidator;
    }

    public async Task<IReadOnlyList<StaffDto>> GetStaffAsync(string ownerId)
    {
        return await _userManager.Users
            .Where(u => u.ShopOwnerId == ownerId && u.Role == "Staff")
            .OrderBy(u => u.CreatedAtUtc)
            .Select(u => new StaffDto
            {
                UserId = u.Id,
                FullName = u.FullName,
                Email = u.Email!,
                CreatedAtUtc = u.CreatedAtUtc
            })
            .ToListAsync();
    }

    public async Task<StaffDto> CreateStaffAsync(string ownerId, CreateStaffRequest request)
    {
        await _createStaffValidator.ValidateAndThrowAsync(request);

        var owner = await _userManager.FindByIdAsync(ownerId);
        if (owner is null)
            throw new KeyNotFoundException("Owner account pawa jay ni.");

        if (owner.Role == "Staff")
            throw new UnauthorizedAccessException("Staff account theke staff banano jabe na.");

        var existingUser = await _userManager.FindByEmailAsync(request.Email);
        if (existingUser is not null)
            throw new InvalidOperationException("An account with this email already exists.");

        var staff = new ApplicationUser
        {
            UserName = request.Email,
            Email = request.Email,
            FullName = request.FullName.Trim(),
            ShopName = owner.ShopName,
            Role = "Staff",
            ShopOwnerId = owner.Id,
            CreatedAtUtc = DateTime.UtcNow
        };

        var result = await _userManager.CreateAsync(staff, request.Password);
        if (!result.Succeeded)
        {
            var errors = string.Join(" ", result.Errors.Select(e => e.Description));
            throw new InvalidOperationException(errors);
        }

        return new StaffDto
        {
            UserId = staff.Id,
            FullName = staff.FullName,
            Email = staff.Email!,
            CreatedAtUtc = staff.CreatedAtUtc
        };
    }

    public async Task DeleteStaffAsync(string ownerId, string staffId)
    {
        var staff = await _userManager.FindByIdAsync(staffId);
        if (staff is null || staff.ShopOwnerId != ownerId || staff.Role != "Staff")
            throw new KeyNotFoundException("Staff pawa jay ni.");

        var result = await _userManager.DeleteAsync(staff);
        if (!result.Succeeded)
        {
            var errors = string.Join(" ", result.Errors.Select(e => e.Description));
            throw new InvalidOperationException(errors);
        }
    }
}

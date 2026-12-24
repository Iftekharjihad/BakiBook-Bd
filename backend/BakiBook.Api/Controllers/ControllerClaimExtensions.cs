using System.Security.Claims;

namespace BakiBook.Api.Controllers;

public static class ControllerClaimExtensions
{
    // Staff login korle token-e shopOwnerId claim thake (dokandar-er id),
    // jate staff-er data-o dokandar-er shop-er under-ei jay.
    // Owner nije login korle oi claim thake na, tokhon nijer id-i owner id.
    public static string ShopOwnerId(this ClaimsPrincipal user)
    {
        return user.FindFirstValue("shopOwnerId")
            ?? user.FindFirstValue(ClaimTypes.NameIdentifier)
            ?? user.FindFirstValue("sub")
            ?? throw new UnauthorizedAccessException("Login kora nai.");
    }

    public static bool IsStaff(this ClaimsPrincipal user)
    {
        var role = user.FindFirstValue(ClaimTypes.Role)
            ?? user.FindFirstValue("role");

        return string.Equals(role, "Staff", StringComparison.OrdinalIgnoreCase);
    }
}

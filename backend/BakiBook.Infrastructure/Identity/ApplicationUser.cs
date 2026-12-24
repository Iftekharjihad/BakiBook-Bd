using Microsoft.AspNetCore.Identity;

namespace BakiBook.Infrastructure.Identity;

public class ApplicationUser : IdentityUser
{
    public string FullName { get; set; } = string.Empty;
    public string ShopName { get; set; } = string.Empty;
    public string Role { get; set; } = "Owner";
    public string? ShopOwnerId { get; set; }
    public DateTime CreatedAtUtc { get; set; } = DateTime.UtcNow;
}
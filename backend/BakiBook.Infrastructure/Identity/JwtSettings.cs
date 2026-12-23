namespace BakiBook.Infrastructure.Identity;

public class JwtSettings
{
    public string Key { get; set; } = string.Empty;
    public string Issuer { get; set; } = "BakiBookApi";
    public string Audience { get; set; } = "BakiBookFrontend";
    public int ExpiryMinutes { get; set; } = 1440;
}
namespace BakiBook.Application.Interfaces;

public interface IJwtTokenGenerator
{
    (string Token, DateTime ExpiresAtUtc) GenerateToken(
        string userId, string email, string fullName, string shopName,
        string role, string shopOwnerId);
}
using BakiBook.Application.DTOs.Auth;
using BakiBook.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace BakiBook.Api.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController : ControllerBase
{
    private readonly IAuthService _authService;

    public AuthController(IAuthService authService)
    {
        _authService = authService;
    }

    [HttpPost("register")]
    public async Task<ActionResult<AuthResponse>> Register(RegisterRequest request)
    {
        var response = await _authService.RegisterAsync(request);
        return Ok(response);
    }

    [HttpPost("login")]
    public async Task<ActionResult<AuthResponse>> Login(LoginRequest request)
    {
        var response = await _authService.LoginAsync(request);
        return Ok(response);
    }

    [HttpPost("forgot-password")]
    public async Task<IActionResult> ForgotPassword(ForgotPasswordRequest request)
    {
        await _authService.ForgotPasswordAsync(request);
        return Ok(new { message = "Jodi account thake, reset link email-e pathano hoyeche." });
    }

    [HttpPost("reset-password")]
    public async Task<IActionResult> ResetPassword(ResetPasswordRequest request)
    {
        await _authService.ResetPasswordAsync(request);
        return Ok(new { message = "Password reset hoyeche. Ekhon login korun." });
    }

    [Authorize]
    [HttpGet("me")]
    public ActionResult<CurrentUserResponse> Me()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier)
            ?? User.FindFirstValue("sub") ?? string.Empty;

        var response = new CurrentUserResponse
        {
            UserId = userId,
            Email = User.FindFirstValue(ClaimTypes.Email)
                ?? User.FindFirstValue("email") ?? string.Empty,
            FullName = User.FindFirstValue(ClaimTypes.Name)
                ?? User.FindFirstValue("name") ?? string.Empty,
            ShopName = User.FindFirstValue("shopName") ?? string.Empty,
            Role = User.FindFirstValue(ClaimTypes.Role)
                ?? User.FindFirstValue("role") ?? "Owner",
            ShopOwnerId = User.FindFirstValue("shopOwnerId") ?? userId
        };

        return Ok(response);
    }
}
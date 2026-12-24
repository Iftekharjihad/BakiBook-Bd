using BakiBook.Application.DTOs.Auth;
using BakiBook.Application.Interfaces;
using FluentValidation;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.Configuration;

namespace BakiBook.Infrastructure.Identity;

public class AuthService : IAuthService
{
    private readonly UserManager<ApplicationUser> _userManager;
    private readonly IJwtTokenGenerator _jwtTokenGenerator;
    private readonly IValidator<RegisterRequest> _registerValidator;
    private readonly IValidator<LoginRequest> _loginValidator;
    private readonly IValidator<ForgotPasswordRequest> _forgotPasswordValidator;
    private readonly IValidator<ResetPasswordRequest> _resetPasswordValidator;
    private readonly IEmailSender _emailSender;
    private readonly IConfiguration _configuration;

    public AuthService(
        UserManager<ApplicationUser> userManager,
        IJwtTokenGenerator jwtTokenGenerator,
        IValidator<RegisterRequest> registerValidator,
        IValidator<LoginRequest> loginValidator,
        IValidator<ForgotPasswordRequest> forgotPasswordValidator,
        IValidator<ResetPasswordRequest> resetPasswordValidator,
        IEmailSender emailSender,
        IConfiguration configuration)
    {
        _userManager = userManager;
        _jwtTokenGenerator = jwtTokenGenerator;
        _registerValidator = registerValidator;
        _loginValidator = loginValidator;
        _forgotPasswordValidator = forgotPasswordValidator;
        _resetPasswordValidator = resetPasswordValidator;
        _emailSender = emailSender;
        _configuration = configuration;
    }

    public async Task<AuthResponse> RegisterAsync(RegisterRequest request)
    {
        await _registerValidator.ValidateAndThrowAsync(request);

        var existingUser = await _userManager.FindByEmailAsync(request.Email);
        if (existingUser is not null)
            throw new InvalidOperationException("An account with this email already exists.");

        var user = new ApplicationUser
        {
            UserName = request.Email,
            Email = request.Email,
            FullName = request.FullName.Trim(),
            ShopName = request.ShopName.Trim(),
            Role = "Owner",
            CreatedAtUtc = DateTime.UtcNow
        };
        user.ShopOwnerId = user.Id;

        var result = await _userManager.CreateAsync(user, request.Password);
        if (!result.Succeeded)
        {
            var errors = string.Join(" ", result.Errors.Select(e => e.Description));
            throw new InvalidOperationException(errors);
        }

        return BuildAuthResponse(user);
    }

    public async Task<AuthResponse> LoginAsync(LoginRequest request)
    {
        await _loginValidator.ValidateAndThrowAsync(request);

        var user = await _userManager.FindByEmailAsync(request.Email);
        if (user is null)
            throw new UnauthorizedAccessException("Invalid email or password.");

        if (await _userManager.IsLockedOutAsync(user))
            throw new UnauthorizedAccessException("Account is temporarily locked. Try again later.");

        var passwordValid = await _userManager.CheckPasswordAsync(user, request.Password);
        if (!passwordValid)
        {
            await _userManager.AccessFailedAsync(user);

            if (await _userManager.IsLockedOutAsync(user))
                throw new UnauthorizedAccessException("Account is temporarily locked. Try again later.");

            throw new UnauthorizedAccessException("Invalid email or password.");
        }

        await _userManager.ResetAccessFailedCountAsync(user);

        return BuildAuthResponse(user);
    }

    public async Task ForgotPasswordAsync(ForgotPasswordRequest request)
    {
        await _forgotPasswordValidator.ValidateAndThrowAsync(request);

        var user = await _userManager.FindByEmailAsync(request.Email);
        if (user is null)
            return; // Account na thakleo chupchap — enumeration atkate.

        var token = await _userManager.GeneratePasswordResetTokenAsync(user);

        var frontendUrl = (_configuration["App:FrontendUrl"]
            ?? "http://localhost:3000").TrimEnd('/');
        var resetLink = $"{frontendUrl}/reset-password" +
            $"?email={Uri.EscapeDataString(user.Email!)}" +
            $"&token={Uri.EscapeDataString(token)}";

        var subject = "BakiBook BD — Password reset / পাসওয়ার্ড রিসেট";
        var htmlBody = $"""
            <p>Assalamu alaikum {user.FullName},</p>
            <p>Apnar BakiBook BD account-er password reset korar request peyechi.
            Nicher link-e click kore notun password din:</p>
            <p><a href="{resetLink}">Password reset korun</a></p>
            <p>Link-ti kichukkhoner moddhe expire hoye jabe.
            Apni request na kore thakle ei email ignore korun — apnar password bodlabe na.</p>
            <hr />
            <p>We received a request to reset your BakiBook BD password.
            Click the link above to set a new password. The link expires soon.
            If you did not request this, ignore this email — your password stays unchanged.</p>
            """;

        await _emailSender.SendAsync(user.Email!, subject, htmlBody);
    }

    public async Task ResetPasswordAsync(ResetPasswordRequest request)
    {
        await _resetPasswordValidator.ValidateAndThrowAsync(request);

        var user = await _userManager.FindByEmailAsync(request.Email);
        if (user is null)
            throw new InvalidOperationException("Reset link invalid or expired.");

        var result = await _userManager.ResetPasswordAsync(
            user, request.Token, request.NewPassword);
        if (!result.Succeeded)
            throw new InvalidOperationException("Reset link invalid or expired.");

        await _userManager.ResetAccessFailedCountAsync(user);
        await _userManager.SetLockoutEndDateAsync(user, null);
    }

    private AuthResponse BuildAuthResponse(ApplicationUser user)
    {
        var role = string.IsNullOrEmpty(user.Role) ? "Owner" : user.Role;
        var shopOwnerId = user.ShopOwnerId ?? user.Id;

        var (token, expiresAtUtc) = _jwtTokenGenerator.GenerateToken(
            user.Id, user.Email!, user.FullName, user.ShopName, role, shopOwnerId);

        return new AuthResponse
        {
            Token = token,
            ExpiresAtUtc = expiresAtUtc,
            UserId = user.Id,
            FullName = user.FullName,
            ShopName = user.ShopName,
            Email = user.Email!,
            Role = role,
            ShopOwnerId = shopOwnerId
        };
    }
}
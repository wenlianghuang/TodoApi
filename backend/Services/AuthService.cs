using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using TodoApi.Data;
using TodoApi.Models;

namespace TodoApi.Services;

public class AuthService(AppDbContext db, IPasswordHasher<User> passwordHasher)
{
    public async Task<AuthResult> RegisterAsync(string username, string password)
    {
        username = username.Trim();

        if (string.IsNullOrWhiteSpace(username) || string.IsNullOrEmpty(password))
        {
            return AuthResult.Fail("Username and password are required.", StatusCodes.Status400BadRequest);
        }

        if (await db.Users.AnyAsync(u => u.Username == username))
        {
            return AuthResult.Fail("Username already exists.", StatusCodes.Status409Conflict);
        }

        var user = new User { Username = username };
        user.PasswordHash = passwordHasher.HashPassword(user, password);
        db.Users.Add(user);
        await db.SaveChangesAsync();

        return AuthResult.Ok("Registration successful. You can sign in now.");
    }

    public async Task<AuthResult> LoginAsync(string username, string password)
    {
        username = username.Trim();

        var user = await db.Users.FirstOrDefaultAsync(u => u.Username == username);
        if (user is null)
        {
            return AuthResult.Fail("Invalid username or password.", StatusCodes.Status401Unauthorized);
        }

        var verification = passwordHasher.VerifyHashedPassword(user, user.PasswordHash, password);
        if (verification == PasswordVerificationResult.Failed)
        {
            return AuthResult.Fail("Invalid username or password.", StatusCodes.Status401Unauthorized);
        }

        if (verification == PasswordVerificationResult.SuccessRehashNeeded)
        {
            user.PasswordHash = passwordHasher.HashPassword(user, password);
            await db.SaveChangesAsync();
        }

        return AuthResult.Ok("Login successful.");
    }

    public async Task<AuthResult> ResetPasswordAsync(string username, string newPassword)
    {
        username = username.Trim();

        if (string.IsNullOrWhiteSpace(username) || string.IsNullOrEmpty(newPassword))
        {
            return AuthResult.Fail("Username and new password are required.", StatusCodes.Status400BadRequest);
        }

        var user = await db.Users.FirstOrDefaultAsync(u => u.Username == username);
        if (user is null)
        {
            return AuthResult.Fail("User not found.", StatusCodes.Status404NotFound);
        }

        user.PasswordHash = passwordHasher.HashPassword(user, newPassword);
        await db.SaveChangesAsync();

        return AuthResult.Ok("Password updated. You can sign in with your new password.");
    }
}

public record AuthResult(bool Success, string Message, int StatusCode)
{
    public static AuthResult Ok(string message) => new(true, message, StatusCodes.Status200OK);
    public static AuthResult Fail(string message, int statusCode) => new(false, message, statusCode);
}

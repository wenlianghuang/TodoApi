using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using TodoApi.Models;

namespace TodoApi.Data;

public static class DbSeeder
{
    public static async Task SeedAsync(AppDbContext db, IPasswordHasher<User> passwordHasher)
    {
        await UpgradeLegacyPlainTextPasswordAsync(db, passwordHasher, "matt", "wenliang");

        if (await db.Users.AnyAsync())
        {
            return;
        }

        var user = new User { Username = "matt" };
        user.PasswordHash = passwordHasher.HashPassword(user, "wenliang");
        db.Users.Add(user);
        await db.SaveChangesAsync();
    }

    private static async Task UpgradeLegacyPlainTextPasswordAsync(
        AppDbContext db,
        IPasswordHasher<User> passwordHasher,
        string username,
        string plainPassword)
    {
        var user = await db.Users.FirstOrDefaultAsync(u => u.Username == username);
        if (user is null)
        {
            return;
        }

        if (passwordHasher.VerifyHashedPassword(user, user.PasswordHash, plainPassword)
            != PasswordVerificationResult.Failed)
        {
            return;
        }

        user.PasswordHash = passwordHasher.HashPassword(user, plainPassword);
        await db.SaveChangesAsync();
    }
}

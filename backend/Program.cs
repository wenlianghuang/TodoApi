using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using TodoApi.Data;
using TodoApi.Models;
using TodoApi.Services;

var builder = WebApplication.CreateBuilder(args);

var connectionString = builder.Configuration.GetConnectionString("DefaultConnection")
    ?? throw new InvalidOperationException("Connection string 'DefaultConnection' is not configured.");

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseMySql(connectionString, new MySqlServerVersion(new Version(8, 0, 36))));

builder.Services.AddSingleton<IPasswordHasher<User>, PasswordHasher<User>>();
builder.Services.AddScoped<AuthService>();

builder.Services.AddOpenApi();
builder.Services.AddCors(options =>
{
    options.AddPolicy("ViteDev", policy =>
    {
        policy.WithOrigins("http://localhost:5173")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    var passwordHasher = scope.ServiceProvider.GetRequiredService<IPasswordHasher<User>>();
    await db.Database.MigrateAsync();
    await DbSeeder.SeedAsync(db, passwordHasher);
}

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection(); 
app.UseCors("ViteDev"); 
var auth = app.MapGroup("/api/auth").WithTags("Auth");
auth.MapPost("/register", async (AuthRequest request, AuthService auth) =>
{
    var result = await auth.RegisterAsync(request.Username, request.Password);
    return result.Success ? Results.Ok(new AuthResponse(result.Success, result.Message)) : Results.Json(new AuthResponse(result.Success, result.Message), statusCode: result.StatusCode);
});

auth.MapPost("/login", async (AuthRequest request, AuthService auth) =>
{
    var result = await auth.LoginAsync(request.Username, request.Password);
    return result.Success ? Results.Ok(new AuthResponse(result.Success, result.Message)) : Results.Json(new AuthResponse(result.Success, result.Message), statusCode: result.StatusCode);
});

auth.MapPost("/reset-password", async (AuthRequest request, AuthService auth) =>
{
    var result = await auth.ResetPasswordAsync(request.Username, request.Password);
    return result.Success ? Results.Ok(new AuthResponse(result.Success, result.Message)) : Results.Json(new AuthResponse(result.Success, result.Message), statusCode: result.StatusCode);
});

app.Run();

record AuthRequest(string Username, string Password);
record AuthResponse(bool Success, string Message);

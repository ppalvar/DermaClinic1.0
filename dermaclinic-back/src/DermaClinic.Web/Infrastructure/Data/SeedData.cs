using DermaClinic.Web.Domain.Shared;
using DermaClinic.Web.Domain.UserAggregate;
using DermaClinic.Web.Domain.HomepageAggregate;
using Microsoft.EntityFrameworkCore;

namespace DermaClinic.Web.Infrastructure.Data;

public static class SeedData
{
  public static async Task InitializeAsync(AppDbContext db, ILogger logger)
  {
    await SeedAdminUserAsync(db, logger);
    await SeedHomepageAsync(db, logger);
  }

  //  Admin user 
  private static async Task SeedAdminUserAsync(AppDbContext db, ILogger logger)
  {
    if (await db.Set<User>().AnyAsync(u => u.Role == Role.Admin))
    {
      logger.LogInformation("Admin user already exists â€“ skipping seed.");
      return;
    }

    var password = GenerateRandomPassword();
    var hash = BCrypt.Net.BCrypt.HashPassword(password);

    db.Set<User>().Add(User.Create("Admin", "admin@dermaclinic.com", Role.Admin, hash));
    await db.SaveChangesAsync();

    logger.LogInformation("â•”==============================================â•—");
    logger.LogInformation("â•‘  Admin user seeded                           â•‘");
    logger.LogInformation("â•‘  Email:    admin@dermaclinic.com             â•‘");
    logger.LogInformation("â•‘  Password: {Password,-36} â•‘", password);
    logger.LogInformation("â•š==============================================â•");
  }

  //  Homepage
  private static async Task SeedHomepageAsync(AppDbContext db, ILogger logger)
  {
    if (await db.Set<HomepageSection>().AnyAsync())
    {
      logger.LogInformation("Homepage sections already exist â€“ skipping seed.");
      return;
    }

    var hero = HomepageSection.Create(new SectionPayload(
      SectionType: "Hero",
      AdminLabel: "Homepage hero",
      DisplayOrder: 10,
      IsPublished: true,
      Eyebrow: Ml("Dermatologia clinica y estetica", "Clinical and aesthetic dermatology", "Dermatologia clinica e estetica"),
      Title: Ml("Cuidado experto para una piel saludable", "Expert care for healthy skin", "Cuidado especializado para uma pele saudavel"),
      Body: Ml("Atencion dermatologica personalizada.", "Personalized dermatology care.", "Atendimento dermatologico personalizado."),
      SecondaryBody: MultiLanguageText.Empty,
      ImageUrl: "https://images.pexels.com/photos/5069432/pexels-photo-5069432.jpeg?auto=compress&cs=tinysrgb&w=1800",
      ImageAlt: Ml("Consultorio dermatologico", "Dermatology consultation room", "Consultorio dermatologico"),
      PrimaryLabel: MultiLanguageText.Empty,
      PrimaryUrl: null,
      SecondaryLabel: Ml("Conocer mas", "Learn more", "Saiba mais"),
      SecondaryUrl: "#welcome",
      CssVariant: null
    ));

    db.Set<HomepageSection>().Add(hero);
    await db.SaveChangesAsync();
    logger.LogInformation("Homepage seed completed.");
  }

  //  Helpers 
  private static MultiLanguageText Ml(string es, string en, string pt) =>
    MultiLanguageText.From(es, en, pt);

  private static string GenerateRandomPassword(int length = 14)
  {
    const string chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789!@#$";
    using var rng = System.Security.Cryptography.RandomNumberGenerator.Create();
    var bytes = new byte[length];
    rng.GetBytes(bytes);
    return new string(bytes.Select(b => chars[b % chars.Length]).ToArray());
  }
}

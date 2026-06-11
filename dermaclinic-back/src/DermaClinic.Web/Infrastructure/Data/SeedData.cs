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

    logger.LogInformation("Admin user seeded");
    logger.LogInformation("Email: admin@dermaclinic.com");
    logger.LogInformation("Password: {Password}", password);
  }

  //  Homepage
  private static async Task SeedHomepageAsync(AppDbContext db, ILogger logger)
  {
    if (await db.Set<HomepageSection>().AnyAsync())
    {
      logger.LogInformation("Homepage sections already exist - skipping seed.");
      return;
    }

    var hero = HomepageSection.Create(new SectionPayload(
        SectionType: "Hero",
        AdminLabel: "Homepage hero",
        DisplayOrder: 10,
        IsPublished: true,
        Eyebrow: Ml("Dermatologia clinica y estetica", "Clinical and aesthetic dermatology", "Dermatologia clinica e estetica"),
        Title: Ml("Cuidado experto para una piel saludable", "Expert care for healthy skin", "Cuidado especializado para uma pele saudavel"),
        Body: Ml("Atencion dermatologica personalizada con tecnologia moderna, criterio medico y una experiencia cercana desde la primera consulta.", "Personalized dermatology care with modern technology, medical judgment, and a warm experience from the first visit.", "Atendimento dermatologico personalizado com tecnologia moderna, criterio medico e uma experiencia proxima desde a primeira consulta."),
        SecondaryBody: MultiLanguageText.Empty,
        ImageUrl: "https://images.pexels.com/photos/5069432/pexels-photo-5069432.jpeg?auto=compress&cs=tinysrgb&w=1800",
        ImageAlt: Ml("Consultorio dermatologico", "Dermatology consultation room", "Consultorio dermatologico"),
        PrimaryLabel: MultiLanguageText.Empty,
        PrimaryUrl: null,
        SecondaryLabel: Ml("Conocer mas", "Learn more", "Saiba mais"),
        SecondaryUrl: "#welcome",
        CssVariant: null
    ));

    var welcome = HomepageSection.Create(new SectionPayload(
        SectionType: "Welcome",
        AdminLabel: "Welcome and credentials",
        DisplayOrder: 20,
        IsPublished: true,
        Eyebrow: Ml("Bienvenidos", "Welcome", "Bem-vindos"),
        Title: Ml("Una clinica dermatologica pensada para cada etapa de la piel", "A dermatology clinic for every stage of skin", "Uma clinica dermatologica pensada para cada etapa da pele"),
        Body: Ml("Combinamos diagnostico medico, prevencion y tratamientos esteticos con seguimiento claro y humano.", "We combine medical diagnosis, prevention, and aesthetic treatments with clear, human follow-up.", "Combinamos diagnostico medico, prevencao e tratamentos esteticos com acompanhamento claro e humano."),
        SecondaryBody: Ml("Nuestro equipo acompana consultas de rutina, procedimientos laser, acne, manchas, rosacea y dermatologia pediatrica.", "Our team supports routine visits, laser procedures, acne, spots, rosacea, and pediatric dermatology.", "Nossa equipe acompanha consultas de rotina, procedimentos laser, acne, manchas, rosacea e dermatologia pediatrica."),
        ImageUrl: null,
        ImageAlt: MultiLanguageText.Empty,
        PrimaryLabel: MultiLanguageText.Empty,
        PrimaryUrl: null,
        SecondaryLabel: MultiLanguageText.Empty,
        SecondaryUrl: null,
        CssVariant: null
    ));

    welcome.AddItem(new ItemPayload(
        ItemType: "Stat",
        DisplayOrder: 10,
        IsPublished: true,
        Label: Ml("Pacientes acompanados", "Patients cared for", "Pacientes acompanhados"),
        Title: Ml("+12k", "+12k", "+12k"),
        Body: MultiLanguageText.Empty,
        ImageUrl: null,
        ImageAlt: MultiLanguageText.Empty,
        CtaLabel: MultiLanguageText.Empty,
        CtaUrl: null,
        CssVariant: null
    ));

    welcome.AddItem(new ItemPayload(
        ItemType: "Stat",
        DisplayOrder: 20,
        IsPublished: true,
        Label: Ml("Especialidades", "Specialties", "Especialidades"),
        Title: Ml("8", "8", "8"),
        Body: MultiLanguageText.Empty,
        ImageUrl: null,
        ImageAlt: MultiLanguageText.Empty,
        CtaLabel: MultiLanguageText.Empty,
        CtaUrl: null,
        CssVariant: null
    ));

    welcome.AddItem(new ItemPayload(
        ItemType: "Stat",
        DisplayOrder: 30,
        IsPublished: true,
        Label: Ml("Anos de experiencia", "Years of experience", "Anos de experiencia"),
        Title: Ml("+15", "+15", "+15"),
        Body: MultiLanguageText.Empty,
        ImageUrl: null,
        ImageAlt: MultiLanguageText.Empty,
        CtaLabel: MultiLanguageText.Empty,
        CtaUrl: null,
        CssVariant: null
    ));

    var cards = HomepageSection.Create(new SectionPayload(
        SectionType: "Cards",
        AdminLabel: "Featured services",
        DisplayOrder: 30,
        IsPublished: true,
        Eyebrow: MultiLanguageText.Empty,
        Title: Ml("Servicios dermatologicos", "Dermatology services", "Servicos dermatologicos"),
        Body: Ml("Areas de atencion pensadas para diagnosticar, tratar y cuidar la piel con precision.", "Care areas designed to diagnose, treat, and care for skin with precision.", "Areas de atendimento pensadas para diagnosticar, tratar e cuidar da pele com precisao."),
        SecondaryBody: MultiLanguageText.Empty,
        ImageUrl: null,
        ImageAlt: MultiLanguageText.Empty,
        PrimaryLabel: MultiLanguageText.Empty,
        PrimaryUrl: null,
        SecondaryLabel: MultiLanguageText.Empty,
        SecondaryUrl: null,
        CssVariant: null
    ));

    cards.AddItem(new ItemPayload(
        ItemType: "Card",
        DisplayOrder: 10,
        IsPublished: true,
        Label: MultiLanguageText.Empty,
        Title: Ml("Dermatologia general", "General dermatology", "Dermatologia geral"),
        Body: Ml("Control de lunares, acne, rosacea, dermatitis y evaluaciones preventivas.", "Mole checks, acne, rosacea, dermatitis, and preventive evaluations.", "Controle de sinais, acne, rosacea, dermatite e avaliacoes preventivas."),
        ImageUrl: "https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=1200",
        ImageAlt: Ml("Medico conversando con paciente", "Doctor speaking with patient", "Medico conversando com paciente"),
        CtaLabel: MultiLanguageText.Empty,
        CtaUrl: null,
        CssVariant: null
    ));

    cards.AddItem(new ItemPayload(
        ItemType: "Card",
        DisplayOrder: 20,
        IsPublished: true,
        Label: MultiLanguageText.Empty,
        Title: Ml("Dermatologia estetica", "Aesthetic dermatology", "Dermatologia estetica"),
        Body: Ml("Planes de rejuvenecimiento, textura, luminosidad y armonia facial con enfoque medico.", "Plans for rejuvenation, texture, glow, and facial harmony with a medical approach.", "Planos de rejuvenescimento, textura, luminosidade e harmonia facial com enfoque medico."),
        ImageUrl: "https://images.pexels.com/photos/3985329/pexels-photo-3985329.jpeg?auto=compress&cs=tinysrgb&w=1200",
        ImageAlt: Ml("Tratamiento facial dermatologico", "Facial skin care treatment", "Tratamento facial dermatologico"),
        CtaLabel: MultiLanguageText.Empty,
        CtaUrl: null,
        CssVariant: null
    ));

    cards.AddItem(new ItemPayload(
        ItemType: "Card",
        DisplayOrder: 30,
        IsPublished: true,
        Label: MultiLanguageText.Empty,
        Title: Ml("Laser y tecnologia", "Laser and technology", "Laser e tecnologia"),
        Body: Ml("Tratamientos para manchas, vasos, cicatrices y depilacion con equipos especializados.", "Treatments for spots, vessels, scars, and hair removal with specialized equipment.", "Tratamentos para manchas, vasos, cicatrizes e depilacao com equipamentos especializados."),
        ImageUrl: "https://images.pexels.com/photos/5069609/pexels-photo-5069609.jpeg?auto=compress&cs=tinysrgb&w=1200",
        ImageAlt: Ml("Equipo de tratamiento estetico", "Aesthetic treatment equipment", "Equipamento de tratamento estetico"),
        CtaLabel: MultiLanguageText.Empty,
        CtaUrl: null,
        CssVariant: null
    ));

    db.Set<HomepageSection>().AddRange(hero, welcome, cards);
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

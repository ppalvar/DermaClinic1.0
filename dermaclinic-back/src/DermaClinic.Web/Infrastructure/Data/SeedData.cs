using DermaClinic.Web.Domain.ClinicalHistoryAggregate;
using DermaClinic.Web.Domain.HomepageAggregate;
using DermaClinic.Web.Domain.Shared;
using DermaClinic.Web.Domain.UserAggregate;
using Microsoft.EntityFrameworkCore;

namespace DermaClinic.Web.Infrastructure.Data;

public static class SeedData
{
    public static async Task InitializeAsync(AppDbContext db, ILogger logger)
    {
        await SeedAdminUserAsync(db, logger);
        await SeedHomepageAsync(db, logger);
        await SeedDiagnosisCatalogAsync(db, logger);
        await SeedMedicationsAsync(db, logger);
        await SeedMockPatientsAsync(db, logger);
    }

    //  Admin user 
    private static async Task SeedAdminUserAsync(AppDbContext db, ILogger logger)
    {
        if (await db.Set<User>().AnyAsync(u => u.Role == Role.Admin))
        {
            logger.LogInformation("Admin user already exists - skipping seed.");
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

        var services = HomepageSection.Create(new SectionPayload(
            SectionType: "Cards",
            AdminLabel: "Services cards",
            DisplayOrder: 30,
            IsPublished: true,
            Eyebrow: Ml("Nuestros servicios", "Our services", "Nossos servicos"),
            Title: Ml("Dermatologia clinica y estetica", "Clinical and aesthetic dermatology", "Dermatologia clinica e estetica"),
            Body: Ml("Ofrecemos una amplia gama de tratamientos dermatologicos.", "We offer a wide range of dermatological treatments.", "Oferecemos uma ampla gama de tratamentos dermatologicos."),
            SecondaryBody: MultiLanguageText.Empty,
            ImageUrl: null,
            ImageAlt: MultiLanguageText.Empty,
            PrimaryLabel: MultiLanguageText.Empty,
            PrimaryUrl: null,
            SecondaryLabel: MultiLanguageText.Empty,
            SecondaryUrl: null,
            CssVariant: null
        ));
        services.AddItem(new ItemPayload("Card", 10, true, Ml("Acne", "Acne", "Acne"), Ml("Tratamiento de acne", "Acne treatment", "Tratamento de acne"), Ml("Control y tratamiento personalizado del acne con tecnologia moderna.", "Personalized acne control and treatment with modern technology.", "Controle e tratamento personalizado de acne com tecnologia moderna."), null, MultiLanguageText.Empty, MultiLanguageText.Empty, null, null));
        services.AddItem(new ItemPayload("Card", 20, true, Ml("Dermatoscopia", "Dermoscopy", "Dermatoscopia"), Ml("Estudio de lunares", "Mole assessment", "Avaliacao de pintas"), Ml("Evaluacion y seguimiento de lesiones pigmentadas con dermatoscopio digital.", "Evaluation and follow-up of pigmented lesions with digital dermoscopy.", "Avaliacao e acompanhamento de lesoes pigmentadas com dermatoscopia digital."), null, MultiLanguageText.Empty, MultiLanguageText.Empty, null, null));
        services.AddItem(new ItemPayload("Card", 30, true, Ml("Dermatologia pediatrica", "Pediatric dermatology", "Dermatologia pediatrica"), Ml("Piel infantil", "Children skin care", "Pele infantil"), Ml("Atencion especializada para ninos con condiciones dermatologicas.", "Specialized care for children with dermatological conditions.", "Atendimento especializado para criancas com condicoes dermatologicas."), null, MultiLanguageText.Empty, MultiLanguageText.Empty, null, null));
        services.AddItem(new ItemPayload("Card", 40, true, Ml("Laser y estetica", "Laser and aesthetics", "Laser e estetica"), Ml("Tratamientos laser", "Laser treatments", "Tratamentos laser"), Ml("Procedimientos laser para manchas, cicatrices y rejuvenecimiento cutaneo.", "Laser procedures for spots, scars, and skin rejuvenation.", "Procedimentos laser para manchas, cicatrizes e rejuvenescimento cutaneo."), null, MultiLanguageText.Empty, MultiLanguageText.Empty, null, null));

        var blogAcne = HomepageSection.Create(new SectionPayload(
            SectionType: "Content",
            AdminLabel: "Blog: Acne y adolescencia",
            DisplayOrder: 40,
            IsPublished: true,
            Eyebrow: Ml("Blog", "Blog", "Blog"),
            Title: Ml("Acne en la adolescencia: causas y tratamientos efectivos", "Acne in adolescence: causes and effective treatments", "Acne na adolescencia: causas e tratamentos eficazes"),
            Body: Ml("El acne es la afeccion dermatologica mas frecuente en jovenes. Surge por el aumento de sebaceas, cambios hormonales y la proliferacion de Cutibacterium acnes. Un tratamiento adecuado combina higiene, topicos y antibioticos o isotretinoina cuando es necesario.", "Acne is the most common skin condition in young people. It arises from increased sebaceous activity, hormonal changes, and Cutibacterium acnes proliferation. Proper treatment combines hygiene, topicals, and when necessary, antibiotics or isotretinoin.", "A acne e a afeccao dermatologica mais frequente em jovens. Surge pelo aumento das glandulas sebaceas, mudancas hormonais e proliferacao de Cutibacterium acnes. Um tratamento adequado combina higiene, topicos e antibioticos ou isotretinoina quando necessario."),
            SecondaryBody: Ml("Consulta a tu dermatologo si el acne persiste mas de 8 semanas o deja cicatrices.", "Consult your dermatologist if acne persists more than 8 weeks or leaves scars.", "Consulte seu dermatologista se a acne persistir mais de 8 semanas ou deixar cicatrizes."),
            ImageUrl: "https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg?auto=compress&cs=tinysrgb&w=1200",
            ImageAlt: Ml("Adolescente con tratamiento facial", "Teenager with facial treatment", "Adolescente com tratamento facial"),
            PrimaryLabel: Ml("Pedir turno", "Book appointment", "Agendar consulta"),
            PrimaryUrl: "#appointment",
            SecondaryLabel: MultiLanguageText.Empty,
            SecondaryUrl: null,
            CssVariant: null
        ));

        var blogSolar = HomepageSection.Create(new SectionPayload(
            SectionType: "Content",
            AdminLabel: "Blog: Proteccion solar",
            DisplayOrder: 50,
            IsPublished: true,
            Eyebrow: Ml("Consejos", "Tips", "Dicas"),
            Title: Ml("Proteccion solar: por que el SPF 50 no es un lujo", "Sun protection: why SPF 50 is not a luxury", "Protecao solar: por que o FPS 50 nao e um luxo"),
            Body: Ml("La radiacion ultravioleta es responsable del 80 por ciento del envejecimiento cutaneo y es el principal factor de riesgo para el melanoma. Un protector solar de amplio espectro SPF 50 aplicado cada dos horas es la medida preventiva mas eficaz disponible.", "Ultraviolet radiation is responsible for 80 percent of skin aging and is the main risk factor for melanoma. A broad-spectrum SPF 50 sunscreen applied every two hours is the most effective preventive measure available.", "A radiacao ultravioleta e responsavel por 80 por cento do envelhecimento cutaneo e e o principal fator de risco para o melanoma. Um protetor solar de amplo espectro FPS 50 aplicado a cada duas horas e a medida preventiva mais eficaz disponivel."),
            SecondaryBody: Ml("Recorda aplicar el protector solar incluso en dias nublados y en interiores frente a ventanas.", "Remember to apply sunscreen even on cloudy days and indoors near windows.", "Lembre-se de aplicar o protetor solar mesmo em dias nublados e em ambientes fechados perto de janelas."),
            ImageUrl: "https://images.pexels.com/photos/1018476/pexels-photo-1018476.jpeg?auto=compress&cs=tinysrgb&w=1200",
            ImageAlt: Ml("Proteccion solar en la playa", "Sun protection at the beach", "Protecao solar na praia"),
            PrimaryLabel: MultiLanguageText.Empty,
            PrimaryUrl: null,
            SecondaryLabel: MultiLanguageText.Empty,
            SecondaryUrl: null,
            CssVariant: null
        ));

        var blogPsoriasis = HomepageSection.Create(new SectionPayload(
            SectionType: "Content",
            AdminLabel: "Blog: Psoriasis",
            DisplayOrder: 60,
            IsPublished: true,
            Eyebrow: Ml("Informacion clinica", "Clinical information", "Informacao clinica"),
            Title: Ml("Psoriasis: entendiendo una enfermedad cronica de la piel", "Psoriasis: understanding a chronic skin disease", "Psoriase: entendendo uma doenca cronica da pele"),
            Body: Ml("La psoriasis es una enfermedad autoinmune cronica que afecta al 2-3 por ciento de la poblacion mundial. Se caracteriza por placas eritematosas con escamas plateadas en codos, rodillas y cuero cabelludo. El tratamiento moderno incluye biologicos que actuan sobre el TNF-alfa y la IL-17, con tasas de remision superiores al 90 por ciento.", "Psoriasis is a chronic autoimmune disease affecting 2-3 percent of the world population. It is characterized by erythematous plaques with silver scales on elbows, knees, and scalp. Modern treatment includes biologics targeting TNF-alpha and IL-17, with remission rates exceeding 90 percent.", "A psoriase e uma doenca autoimune cronica que afeta 2-3 por cento da populacao mundial. E caracterizada por placas eritematosas com escamas prateadas nos cotovelos, joelhos e couro cabeludo. O tratamento moderno inclui biologicos que atuam no TNF-alfa e IL-17, com taxas de remissao superiores a 90 por cento."),
            SecondaryBody: MultiLanguageText.Empty,
            ImageUrl: null,
            ImageAlt: MultiLanguageText.Empty,
            PrimaryLabel: MultiLanguageText.Empty,
            PrimaryUrl: null,
            SecondaryLabel: MultiLanguageText.Empty,
            SecondaryUrl: null,
            CssVariant: null
        ));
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
        welcome.AddItem(new ItemPayload("Stat", 10, true, Ml("Pacientes acompanados", "Patients cared for", "Pacientes acompanhados"), Ml("+12k", "+12k", "+12k"), MultiLanguageText.Empty, null, MultiLanguageText.Empty, MultiLanguageText.Empty, null, null));
        welcome.AddItem(new ItemPayload("Stat", 20, true, Ml("Especialidades", "Specialties", "Especialidades"), Ml("8", "8", "8"), MultiLanguageText.Empty, null, MultiLanguageText.Empty, MultiLanguageText.Empty, null, null));
        welcome.AddItem(new ItemPayload("Stat", 30, true, Ml("Anos de experiencia", "Years of experience", "Anos de experiencia"), Ml("+15", "+15", "+15"), MultiLanguageText.Empty, null, MultiLanguageText.Empty, MultiLanguageText.Empty, null, null));

        db.Set<HomepageSection>().AddRange(hero, welcome, services, blogAcne, blogSolar, blogPsoriasis);
        await db.SaveChangesAsync();
        logger.LogInformation("Homepage sections seeded.");
    }

    //  Diagnosis catalog 
    private static async Task SeedDiagnosisCatalogAsync(AppDbContext db, ILogger logger)
    {
        if (await db.Set<DiagnosisCatalog>().AnyAsync())
        {
            logger.LogInformation("DiagnosisCatalog already seeded - skipping.");
            return;
        }

        var diagnoses = new[]
        {
            DiagnosisCatalog.Create("Acne vulgar",               DiagnosisCategory.Inflammatory, "L70.0"),
            DiagnosisCatalog.Create("Dermatitis atopica",        DiagnosisCategory.Inflammatory, "L20.9"),
            DiagnosisCatalog.Create("Psoriasis en placas",       DiagnosisCategory.Inflammatory, "L40.0"),
            DiagnosisCatalog.Create("Rosacea",                   DiagnosisCategory.Inflammatory, "L71.9"),
            DiagnosisCatalog.Create("Urticaria aguda",           DiagnosisCategory.Inflammatory, "L50.9"),
            DiagnosisCatalog.Create("Dermatitis de contacto",    DiagnosisCategory.Inflammatory, "L23.9"),
            DiagnosisCatalog.Create("Tina corporis",             DiagnosisCategory.Infectious,   "B35.4"),
            DiagnosisCatalog.Create("Tina pedis",                DiagnosisCategory.Infectious,   "B35.3"),
            DiagnosisCatalog.Create("Candidiasis cutanea",       DiagnosisCategory.Infectious,   "B37.2"),
            DiagnosisCatalog.Create("Herpes simple",             DiagnosisCategory.Infectious,   "B00.9"),
            DiagnosisCatalog.Create("Herpes zoster",             DiagnosisCategory.Infectious,   "B02.9"),
            DiagnosisCatalog.Create("Verruga vulgar",            DiagnosisCategory.Infectious,   "B07"),
            DiagnosisCatalog.Create("Melanoma maligno",          DiagnosisCategory.Oncological,  "C43.9"),
            DiagnosisCatalog.Create("Carcinoma basocelular",     DiagnosisCategory.Oncological,  "C44.9"),
            DiagnosisCatalog.Create("Carcinoma espinocelular",   DiagnosisCategory.Oncological,  "C44.9"),
            DiagnosisCatalog.Create("Queratosis actinica",       DiagnosisCategory.Oncological,  "L57.0"),
            DiagnosisCatalog.Create("Nevo melanocitico benigno", DiagnosisCategory.Oncological,  "D22.9"),
            DiagnosisCatalog.Create("Alopecia areata",           DiagnosisCategory.Autoimmune,   "L63.9"),
            DiagnosisCatalog.Create("Lupus eritematoso cutaneo", DiagnosisCategory.Autoimmune,   "L93.0"),
            DiagnosisCatalog.Create("Vitiligo",                  DiagnosisCategory.Autoimmune,   "L80"),
        };

        db.Set<DiagnosisCatalog>().AddRange(diagnoses);
        await db.SaveChangesAsync();
        logger.LogInformation("Seeded {Count} diagnoses.", diagnoses.Length);
    }

    //  Medications 
    private static async Task SeedMedicationsAsync(AppDbContext db, ILogger logger)
    {
        if (await db.Set<Medication>().AnyAsync())
        {
            logger.LogInformation("Medications already seeded - skipping.");
            return;
        }

        // Simple medications
        var simple = new[]
        {
            Medication.Create("Betametasona",   MedicationForm.Cream,    "Diprosone",    "0.05%"),
            Medication.Create("Hidrocortisona", MedicationForm.Cream,    "Locoid",       "1%"),
            Medication.Create("Tacrolimus",     MedicationForm.Ointment, "Protopic",     "0.1%"),
            Medication.Create("Tretinoin",      MedicationForm.Cream,    "Retin-A",      "0.025%"),
            Medication.Create("Clotrimazol",    MedicationForm.Cream,    "Lotrimin",     "1%"),
            Medication.Create("Ivermectina",    MedicationForm.Cream,    "Soolantra",    "1%"),
            Medication.Create("Isotretinoin",   MedicationForm.Capsule,  "Roacutan",     "20mg"),
            Medication.Create("Doxiciclina",    MedicationForm.Capsule,  "Vibramicina",  "100mg"),
            Medication.Create("Cetirizina",     MedicationForm.Tablet,   "Zyrtec",       "10mg"),
            Medication.Create("Metronidazol",   MedicationForm.Cream,    "Flagyl",       "0.75%"),
            Medication.Create("Adapaleno",      MedicationForm.Gel,      "Differin",     "0.1%"),
            Medication.Create("Ketoconazol",    MedicationForm.Shampoo,  "Nizoral",      "2%"),
            Medication.Create("Minoxidil",      MedicationForm.Solution, "Regaine",      "5%"),
            Medication.Create("Aciclovir",      MedicationForm.Cream,    "Zovirax",      "5%"),
            Medication.Create("Terbinafina",    MedicationForm.Tablet,   "Lamisil",      "250mg"),
        };
        db.Set<Medication>().AddRange(simple);
        await db.SaveChangesAsync();

        // Compound medication example: Diprogenta (Betametasona + Gentamicina)
        var diprogenta = Medication.Create(
            "Betametasona + Gentamicina", MedicationForm.Cream,
            "Diprogenta", isCompound: true,
            notes: "Corticoide + antibiotico topico para infecciones bacterianas con componente inflamatorio");
        db.Set<Medication>().Add(diprogenta);
        await db.SaveChangesAsync();

        db.Set<MedicationIngredient>().AddRange(
            MedicationIngredient.Create(diprogenta.Id, "Betametasona dipropionato", "0.05%"),
            MedicationIngredient.Create(diprogenta.Id, "Gentamicina sulfato", "0.1%")
        );

        // Another compound: Treclin (Tretinoin + Clindamicina)
        var treclin = Medication.Create(
            "Tretinoin + Clindamicina", MedicationForm.Gel,
            "Treclin", isCompound: true,
            notes: "Combinacion para acne inflamatorio moderado");
        db.Set<Medication>().Add(treclin);
        await db.SaveChangesAsync();

        db.Set<MedicationIngredient>().AddRange(
            MedicationIngredient.Create(treclin.Id, "Tretinoina", "0.025%"),
            MedicationIngredient.Create(treclin.Id, "Clindamicina fosfato", "1.2%")
        );

        await db.SaveChangesAsync();
        logger.LogInformation("Seeded {Count} medications (including 2 compounds).", simple.Length + 2);
    }

    //  Mock patients & visits 
    private static async Task SeedMockPatientsAsync(AppDbContext db, ILogger logger)
    {
        if (await db.Set<Patient>().AnyAsync())
        {
            logger.LogInformation("Patients already seeded - skipping.");
            return;
        }

        var adminUser = await db.Set<User>().FirstAsync(u => u.Role == Role.Admin);
        var adminId = adminUser.Id;

        //  Patient 1: Mari­a Fernandez 
        var maria = Patient.Create("12345678", DocumentType.CI, "Maria Fernandez Lopez",
            new DateOnly(1985, 3, 14), BiologicalSex.Female,
            email: "maria.fernandez@gmail.com", phone: "099123456",
            occupation: "Maestra", skinPhototype: SkinPhototype.TypeII,
            referredBy: "Dra. Ana Perez");
        db.Set<Patient>().Add(maria);
        await db.SaveChangesAsync();

        var mariaRecord = MedicalRecord.Create(maria.Id,
            personalHistory: "Rinitis alergica cronica. Sin antecedentes dermatologicos previos.",
            familyHistory: "Madre con psoriasis. Abuela con melanoma.",
            knownAllergies: "Penicilina (rash generalizado). Latex.",
            currentMedications: "Loratadina 10mg/dia",
            isAtopic: true, consentSigned: true,
            consentDate: new DateOnly(2024, 8, 10));
        db.Set<MedicalRecord>().Add(mariaRecord);
        await db.SaveChangesAsync();

        var acneDx = await db.Set<DiagnosisCatalog>().FirstAsync(d => d.Name == "Acne vulgar");
        var dermatitisAtopicaDx = await db.Set<DiagnosisCatalog>().FirstAsync(d => d.Name == "Dermatitis atopica");
        var isotretinoin = await db.Set<Medication>().FirstAsync(m => m.GenericName == "Isotretinoin");
        var cetirizina = await db.Set<Medication>().FirstAsync(m => m.GenericName == "Cetirizina");

        var visit1 = Visit.Create(mariaRecord.Id, new DateOnly(2024, 8, 10),
            VisitType.FirstConsultation,
            "Consulta por acne facial severo de 2 años de evolucion",
            adminId, adminId,
            symptomDuration: "2 años",
            generalExamination: "Paciente en buen estado general. Sin adenopatias.",
            assessmentAndPlan: "Acne nodular severo. Se indica isotretinoin sistemico y cuidados locales.");
        db.Set<Visit>().Add(visit1);
        await db.SaveChangesAsync();

        db.Set<ExaminationFinding>().Add(ExaminationFinding.Create(
            visit1.Id, BodyZone.Face, PrimaryLesionType.Nodule,
            SecondaryLesionType.Crust, LesionDistribution.Localised,
            color: "Eritematosa", size: "0.5-1.5cm", isPruriginous: false, isPainful: true,
            notes: "Nodulos inflamatorios con costras serohematicas. Cicatrices atrof icas previas."));
        db.Set<VisitDiagnosis>().Add(VisitDiagnosis.Create(
            visit1.Id, acneDx.Id, DiagnosisType.Confirmed, true, adminId,
            "Acne nodular severo. GAGS 30."));
        db.Set<Treatment>().Add(Treatment.Create(
            visit1.Id, adminId, "20mg/dia", "1 vez al dia oral", TreatmentRoute.Oral,
            isotretinoin.Id, durationDays: 180,
            instructions: "Tomar con comida. Uso de anticonceptivos obligatorio. Control mensual con lab."));
        await db.SaveChangesAsync();

        var visit2 = Visit.Create(mariaRecord.Id, new DateOnly(2024, 11, 5),
            VisitType.FollowUp,
            "Control mensual isotretinoin - 3er mes",
            adminId, adminId,
            evolutionNotes: "Mejoria notable. Reduccion del 60% de lesiones. Xerosis facial leve.",
            assessmentAndPlan: "Respuesta favorable. Continuar mismo esquema. Agregar hidratante facial.");
        db.Set<Visit>().Add(visit2);
        await db.SaveChangesAsync();
        db.Set<ComplementaryStudy>().Add(ComplementaryStudy.Create(
            visit2.Id, StudyType.LabTest, "Perfil lipidico + TGO/TGP",
            adminId, new DateOnly(2024, 11, 5), new DateOnly(2024, 11, 7),
            result: "Colesterol total 185 mg/dL. TGO 22 U/L. TGP 18 U/L. Dentro de rangos normales.",
            isAbnormal: false));
        await db.SaveChangesAsync();

        //  Patient 2: Carlos Suarez 
        var carlos = Patient.Create("87654321", DocumentType.CI, "Carlos Suarez Morales",
            new DateOnly(1972, 7, 22), BiologicalSex.Male,
            email: "csuarez@outlook.com", phone: "091234567",
            occupation: "Agricultor", skinPhototype: SkinPhototype.TypeIII);
        db.Set<Patient>().Add(carlos);
        await db.SaveChangesAsync();

        var carlosRecord = MedicalRecord.Create(carlos.Id,
            personalHistory: "Hipertension arterial en tratamiento. Diabetes tipo 2.",
            familyHistory: "Padre fallecido por melanoma.",
            knownAllergies: "Sin alergias conocidas.",
            consentSigned: true, consentDate: new DateOnly(2025, 1, 8),
            smoker: true);
        db.Set<MedicalRecord>().Add(carlosRecord);
        await db.SaveChangesAsync();

        var queratosis = await db.Set<DiagnosisCatalog>().FirstAsync(d => d.Name == "Queratosis actinica");
        var cbe = await db.Set<DiagnosisCatalog>().FirstAsync(d => d.Name == "Carcinoma basocelular");

        var visitCarlos1 = Visit.Create(carlosRecord.Id, new DateOnly(2025, 1, 8),
            VisitType.FirstConsultation,
            "Lesion en dorso nasal de 6 meses de evolucion que no cicatriza",
            adminId, adminId,
            symptomDuration: "6 meses",
            dermoscopicFindings: "Arborizing vessels, blue-gray ovoid nests, leaf-like structures.",
            assessmentAndPlan: "Lesion compatible con carcinoma basocelular. Se solicita biopsia. Derivacion a cirugia.");
        db.Set<Visit>().Add(visitCarlos1);
        await db.SaveChangesAsync();

        db.Set<ExaminationFinding>().Add(ExaminationFinding.Create(
            visitCarlos1.Id, BodyZone.Face, PrimaryLesionType.Plaque,
            SecondaryLesionType.Ulcer, LesionDistribution.Localised,
            color: "Perlada con centro ulcerado", size: "8mm",
            morphology: "Bordes perlados bien definidos", isPainful: false,
            notes: "Lesion en dorso nasal izquierdo."));
        db.Set<VisitDiagnosis>().Add(VisitDiagnosis.Create(
            visitCarlos1.Id, cbe.Id, DiagnosisType.Presumptive, true, adminId));
        db.Set<VisitDiagnosis>().Add(VisitDiagnosis.Create(
            visitCarlos1.Id, queratosis.Id, DiagnosisType.Presumptive, false, adminId));
        db.Set<ComplementaryStudy>().Add(ComplementaryStudy.Create(
            visitCarlos1.Id, StudyType.Biopsy, "Biopsia punch 4mm lesion nasal",
            adminId, new DateOnly(2025, 1, 8), new DateOnly(2025, 1, 22),
            result: "Carcinoma basocelular nodular. Margenes libres.",
            isAbnormal: true));
        await db.SaveChangesAsync();

        //  Patient 3: Sofia Rodriguez 
        var sofia = Patient.Create("55556789", DocumentType.CI, "Sofia Rodriguez Perez",
            new DateOnly(1995, 11, 30), BiologicalSex.Female,
            email: "sofia.rodriguez@gmail.com", phone: "098765432",
            occupation: "Estudiante universitaria", skinPhototype: SkinPhototype.TypeI);
        db.Set<Patient>().Add(sofia);
        await db.SaveChangesAsync();

        var sofiaRecord = MedicalRecord.Create(sofia.Id,
            familyHistory: "Madre con vitiligo.",
            isAtopic: true, hasPhotodermatosis: true,
            consentSigned: true, consentDate: new DateOnly(2025, 3, 15));
        db.Set<MedicalRecord>().Add(sofiaRecord);
        await db.SaveChangesAsync();

        var vitiligo = await db.Set<DiagnosisCatalog>().FirstAsync(d => d.Name == "Vitiligo");
        var tacrolimus = await db.Set<Medication>().FirstAsync(m => m.GenericName == "Tacrolimus");

        var visitSofia = Visit.Create(sofiaRecord.Id, new DateOnly(2025, 3, 15),
            VisitType.FirstConsultation,
            "Manchas blancas en manos y cuello desde hace 1 año",
            adminId, adminId,
            symptomDuration: "1 año",
            generalExamination: "Paciente en buen estado. Manchas hipopigmentadas en dorso de manos y cuello.",
            dermoscopicFindings: "White glow con Wood lamp positivo. Sin patron inflamatorio.",
            assessmentAndPlan: "Vitiligo no segmentario. Inicio de tratamiento topico inmunomodulador.");
        db.Set<Visit>().Add(visitSofia);
        await db.SaveChangesAsync();

        db.Set<ExaminationFinding>().Add(ExaminationFinding.Create(
            visitSofia.Id, BodyZone.UpperLimbs, PrimaryLesionType.Patch,
            SecondaryLesionType.None, LesionDistribution.Symmetric,
            color: "Hipopigmentada/acromica", size: "2-4cm",
            morphology: "Irregular, bien definida", isPruriginous: false, isPainful: false,
            notes: "Manchas simetricas dorso de manos bilaterales."));
        db.Set<VisitDiagnosis>().Add(VisitDiagnosis.Create(
            visitSofia.Id, vitiligo.Id, DiagnosisType.Confirmed, true, adminId));
        db.Set<Treatment>().Add(Treatment.Create(
            visitSofia.Id, adminId, "Aplicar capa fina BID", "2 veces al dia", TreatmentRoute.Topical,
            tacrolimus.Id, durationDays: 90,
            instructions: "Aplicar en manchas, evitar exposicion solar directa. Control a los 3 meses."));
        db.Set<ComplementaryStudy>().Add(ComplementaryStudy.Create(
            visitSofia.Id, StudyType.WoodLamp, "Lampara de Wood manchas hipopigmentadas",
            adminId, new DateOnly(2025, 3, 15), new DateOnly(2025, 3, 15),
            result: "Fluorescencia blanco brillante en lesiones. Confirma vitiligo.",
            isAbnormal: true));
        await db.SaveChangesAsync();

        logger.LogInformation("Mock patients, records, and visits seeded (3 patients, 4 visits).");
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

using System;
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace DermaClinic.Web.Infrastructure.Data.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "AppointmentRequest",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    FullName = table.Column<string>(type: "character varying(200)", maxLength: 200, nullable: false),
                    Email = table.Column<string>(type: "character varying(254)", maxLength: 254, nullable: false),
                    Phone = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: true),
                    PreferredDate = table.Column<DateOnly>(type: "date", nullable: false),
                    PreferredTimeSlot = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false),
                    ReasonForVisit = table.Column<string>(type: "character varying(2000)", maxLength: 2000, nullable: true),
                    ReferralSource = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: true),
                    LanguagePreference = table.Column<string>(type: "character varying(10)", maxLength: 10, nullable: true),
                    Status = table.Column<string>(type: "text", nullable: false, defaultValue: "Pending"),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    Notes = table.Column<string>(type: "character varying(2000)", maxLength: 2000, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AppointmentRequest", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "HomepageSection",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    SectionType = table.Column<string>(type: "character varying(40)", maxLength: 40, nullable: false, defaultValue: "Content"),
                    AdminLabel = table.Column<string>(type: "character varying(160)", maxLength: 160, nullable: false),
                    DisplayOrder = table.Column<int>(type: "integer", nullable: false),
                    IsPublished = table.Column<bool>(type: "boolean", nullable: false, defaultValue: true),
                    Eyebrow = table.Column<string>(type: "jsonb", nullable: false),
                    Title = table.Column<string>(type: "jsonb", nullable: false),
                    Body = table.Column<string>(type: "jsonb", nullable: false),
                    SecondaryBody = table.Column<string>(type: "jsonb", nullable: false),
                    ImageAlt = table.Column<string>(type: "jsonb", nullable: false),
                    PrimaryLabel = table.Column<string>(type: "jsonb", nullable: false),
                    SecondaryLabel = table.Column<string>(type: "jsonb", nullable: false),
                    ImageUrl = table.Column<string>(type: "character varying(1000)", maxLength: 1000, nullable: true),
                    PrimaryUrl = table.Column<string>(type: "character varying(1000)", maxLength: 1000, nullable: true),
                    SecondaryUrl = table.Column<string>(type: "character varying(1000)", maxLength: 1000, nullable: true),
                    CssVariant = table.Column<string>(type: "character varying(80)", maxLength: 80, nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_HomepageSection", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "User",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    FullName = table.Column<string>(type: "character varying(200)", maxLength: 200, nullable: false),
                    Email = table.Column<string>(type: "character varying(254)", maxLength: 254, nullable: false),
                    Role = table.Column<string>(type: "text", nullable: false, defaultValue: "Doctor"),
                    IsActive = table.Column<bool>(type: "boolean", nullable: false, defaultValue: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    PasswordHash = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_User", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "HomepageItem",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    HomepageSectionId = table.Column<int>(type: "integer", nullable: false),
                    ItemType = table.Column<string>(type: "character varying(40)", maxLength: 40, nullable: false, defaultValue: "Card"),
                    DisplayOrder = table.Column<int>(type: "integer", nullable: false),
                    IsPublished = table.Column<bool>(type: "boolean", nullable: false, defaultValue: true),
                    Label = table.Column<string>(type: "jsonb", nullable: false),
                    Title = table.Column<string>(type: "jsonb", nullable: false),
                    Body = table.Column<string>(type: "jsonb", nullable: false),
                    ImageAlt = table.Column<string>(type: "jsonb", nullable: false),
                    CtaLabel = table.Column<string>(type: "jsonb", nullable: false),
                    ImageUrl = table.Column<string>(type: "character varying(1000)", maxLength: 1000, nullable: true),
                    CtaUrl = table.Column<string>(type: "character varying(1000)", maxLength: 1000, nullable: true),
                    CssVariant = table.Column<string>(type: "character varying(80)", maxLength: 80, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_HomepageItem", x => x.Id);
                    table.ForeignKey(
                        name: "FK_HomepageItem_HomepageSection_HomepageSectionId",
                        column: x => x.HomepageSectionId,
                        principalTable: "HomepageSection",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_AppointmentRequest_CreatedAt",
                table: "AppointmentRequest",
                column: "CreatedAt");

            migrationBuilder.CreateIndex(
                name: "IX_AppointmentRequest_Email",
                table: "AppointmentRequest",
                column: "Email");

            migrationBuilder.CreateIndex(
                name: "IX_AppointmentRequest_Status",
                table: "AppointmentRequest",
                column: "Status");

            migrationBuilder.CreateIndex(
                name: "IX_HomepageItem_HomepageSectionId_DisplayOrder",
                table: "HomepageItem",
                columns: new[] { "HomepageSectionId", "DisplayOrder" });

            migrationBuilder.CreateIndex(
                name: "IX_HomepageSection_DisplayOrder",
                table: "HomepageSection",
                column: "DisplayOrder");

            migrationBuilder.CreateIndex(
                name: "IX_HomepageSection_IsPublished",
                table: "HomepageSection",
                column: "IsPublished");

            migrationBuilder.CreateIndex(
                name: "IX_User_Email",
                table: "User",
                column: "Email",
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "AppointmentRequest");

            migrationBuilder.DropTable(
                name: "HomepageItem");

            migrationBuilder.DropTable(
                name: "User");

            migrationBuilder.DropTable(
                name: "HomepageSection");
        }
    }
}

using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace DermaClinic.Web.Infrastructure.Data.Migrations
{
    /// <inheritdoc />
    public partial class AddNextConsultationAndMultiImage : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<DateOnly>(
                name: "NextConsultationDate",
                table: "Visit",
                type: "date",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "AttachmentUrls",
                table: "ComplementaryStudy",
                type: "text",
                nullable: false,
                defaultValueSql: "'[]'");

            migrationBuilder.Sql("""
                UPDATE "ComplementaryStudy"
                SET "AttachmentUrls" =
                    CASE
                        WHEN "AttachmentUrl" IS NULL OR "AttachmentUrl" = ''
                            THEN '[]'
                        ELSE json_build_array("AttachmentUrl")::text
                    END
                """);

            migrationBuilder.DropColumn(
                name: "AttachmentUrl",
                table: "ComplementaryStudy");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "NextConsultationDate",
                table: "Visit");

            migrationBuilder.AddColumn<string>(
                name: "AttachmentUrl",
                table: "ComplementaryStudy",
                type: "character varying(1000)",
                maxLength: 1000,
                nullable: true);

            migrationBuilder.Sql("""
                UPDATE "ComplementaryStudy"
                SET "AttachmentUrl" =
                    CASE
                        WHEN json_array_length("AttachmentUrls"::json) > 0
                            THEN ("AttachmentUrls"::json ->> 0)
                        ELSE NULL
                    END
                """);

            migrationBuilder.DropColumn(
                name: "AttachmentUrls",
                table: "ComplementaryStudy");
        }
    }
}
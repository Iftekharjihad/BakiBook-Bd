using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace BakiBook.Infrastructure.Persistence.Migrations;

/// <inheritdoc />
public partial class _20261223143845_AddLedgerEntries : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "LedgerEntries",
            columns: table => new
            {
                Id = table.Column<Guid>(type: "uuid", nullable: false),
                CustomerId = table.Column<Guid>(type: "uuid", nullable: false),
                OwnerId = table.Column<string>(type: "character varying(450)", maxLength: 450, nullable: false),
                Type = table.Column<int>(type: "integer", nullable: false),
                Amount = table.Column<decimal>(type: "numeric(18,2)", nullable: false),
                Note = table.Column<string>(type: "character varying(200)", maxLength: 200, nullable: true),
                EntryDate = table.Column<DateOnly>(type: "date", nullable: false),
                IsDeleted = table.Column<bool>(type: "boolean", nullable: false),
                CreatedAtUtc = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_LedgerEntries", x => x.Id);
                table.ForeignKey(
                    name: "FK_LedgerEntries_Customers_CustomerId",
                    column: x => x.CustomerId,
                    principalTable: "Customers",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Cascade);
            });

        migrationBuilder.CreateIndex(
            name: "IX_LedgerEntries_CustomerId",
            table: "LedgerEntries",
            column: "CustomerId");

        migrationBuilder.CreateIndex(
            name: "IX_LedgerEntries_OwnerId_CustomerId_EntryDate",
            table: "LedgerEntries",
            columns: new[] { "OwnerId", "CustomerId", "EntryDate" });
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(
            name: "LedgerEntries");
    }
}

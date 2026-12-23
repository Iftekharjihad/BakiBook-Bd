using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace BakiBook.Infrastructure.Persistence.Migrations;

/// <inheritdoc />
public partial class _20261223062351_AddCustomers : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "Customers",
            columns: table => new
            {
                Id = table.Column<Guid>(type: "uuid", nullable: false),
                OwnerId = table.Column<string>(type: "character varying(450)", maxLength: 450, nullable: false),
                Name = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                Phone = table.Column<string>(type: "character varying(11)", maxLength: 11, nullable: false),
                Address = table.Column<string>(type: "character varying(200)", maxLength: 200, nullable: true),
                OpeningDue = table.Column<decimal>(type: "numeric(18,2)", nullable: false),
                IsDeleted = table.Column<bool>(type: "boolean", nullable: false),
                CreatedAtUtc = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                UpdatedAtUtc = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Customers", x => x.Id);
                table.ForeignKey(
                    name: "FK_Customers_AspNetUsers_OwnerId",
                    column: x => x.OwnerId,
                    principalTable: "AspNetUsers",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Cascade);
            });

        migrationBuilder.CreateIndex(
            name: "IX_Customers_OwnerId_Name",
            table: "Customers",
            columns: new[] { "OwnerId", "Name" });

        migrationBuilder.CreateIndex(
            name: "IX_Customers_OwnerId_Phone",
            table: "Customers",
            columns: new[] { "OwnerId", "Phone" },
            unique: true,
            filter: "\"IsDeleted\" = false");
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(
            name: "Customers");
    }
}

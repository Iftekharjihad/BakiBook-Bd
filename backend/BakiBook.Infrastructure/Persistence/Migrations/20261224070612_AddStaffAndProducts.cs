using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace BakiBook.Infrastructure.Persistence.Migrations;

/// <inheritdoc />
public partial class _20261224070612_AddStaffAndProducts : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.AddColumn<string>(
            name: "Role",
            table: "AspNetUsers",
            type: "character varying(20)",
            maxLength: 20,
            nullable: false,
            defaultValue: "Owner");

        migrationBuilder.AddColumn<string>(
            name: "ShopOwnerId",
            table: "AspNetUsers",
            type: "character varying(450)",
            maxLength: 450,
            nullable: true);

        migrationBuilder.CreateTable(
            name: "Products",
            columns: table => new
            {
                Id = table.Column<Guid>(type: "uuid", nullable: false),
                OwnerId = table.Column<string>(type: "character varying(450)", maxLength: 450, nullable: false),
                Name = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                Unit = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false),
                Price = table.Column<decimal>(type: "numeric(18,2)", nullable: false),
                IsDeleted = table.Column<bool>(type: "boolean", nullable: false),
                CreatedAtUtc = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                UpdatedAtUtc = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Products", x => x.Id);
                table.ForeignKey(
                    name: "FK_Products_AspNetUsers_OwnerId",
                    column: x => x.OwnerId,
                    principalTable: "AspNetUsers",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Cascade);
            });

        migrationBuilder.CreateIndex(
            name: "IX_Products_OwnerId_Name",
            table: "Products",
            columns: new[] { "OwnerId", "Name" });
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(
            name: "Products");

        migrationBuilder.DropColumn(
            name: "Role",
            table: "AspNetUsers");

        migrationBuilder.DropColumn(
            name: "ShopOwnerId",
            table: "AspNetUsers");
    }
}

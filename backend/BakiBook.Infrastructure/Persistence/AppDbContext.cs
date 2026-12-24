using BakiBook.Domain.Entities;
using BakiBook.Infrastructure.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace BakiBook.Infrastructure.Persistence;

public class AppDbContext : IdentityDbContext<ApplicationUser>
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Customer> Customers => Set<Customer>();
    public DbSet<LedgerEntry> LedgerEntries => Set<LedgerEntry>();
    public DbSet<Product> Products => Set<Product>();

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);

        builder.Entity<ApplicationUser>(entity =>
        {
            entity.Property(u => u.FullName).HasMaxLength(100).IsRequired();
            entity.Property(u => u.ShopName).HasMaxLength(100).IsRequired();
            entity.Property(u => u.Role).HasMaxLength(20).IsRequired().HasDefaultValue("Owner");
            entity.Property(u => u.ShopOwnerId).HasMaxLength(450);
        });

        builder.Entity<Customer>(entity =>
        {
            entity.ToTable("Customers");
            entity.HasKey(c => c.Id);
            entity.Property(c => c.OwnerId).HasMaxLength(450).IsRequired();
            entity.Property(c => c.Name).HasMaxLength(100).IsRequired();
            entity.Property(c => c.Phone).HasMaxLength(11).IsRequired();
            entity.Property(c => c.Address).HasMaxLength(200);
            entity.Property(c => c.OpeningDue).HasColumnType("decimal(18,2)");

            entity.HasIndex(c => new { c.OwnerId, c.Phone })
                .IsUnique()
                .HasFilter("\"IsDeleted\" = false");

            entity.HasIndex(c => new { c.OwnerId, c.Name });

            entity.HasOne<ApplicationUser>()
                .WithMany()
                .HasForeignKey(c => c.OwnerId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        builder.Entity<Product>(entity =>
        {
            entity.ToTable("Products");
            entity.HasKey(p => p.Id);
            entity.Property(p => p.OwnerId).HasMaxLength(450).IsRequired();
            entity.Property(p => p.Name).HasMaxLength(100).IsRequired();
            entity.Property(p => p.Unit).HasMaxLength(20).IsRequired();
            entity.Property(p => p.Price).HasColumnType("decimal(18,2)");

            entity.HasIndex(p => new { p.OwnerId, p.Name });

            entity.HasOne<ApplicationUser>()
                .WithMany()
                .HasForeignKey(p => p.OwnerId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        builder.Entity<LedgerEntry>(entity =>
        {
            entity.ToTable("LedgerEntries");
            entity.HasKey(e => e.Id);
            entity.Property(e => e.OwnerId).HasMaxLength(450).IsRequired();
            entity.Property(e => e.Amount).HasColumnType("decimal(18,2)");
            entity.Property(e => e.Note).HasMaxLength(200);

            entity.HasIndex(e => new { e.OwnerId, e.CustomerId, e.EntryDate });

            entity.HasOne<Customer>()
                .WithMany()
                .HasForeignKey(e => e.CustomerId)
                .OnDelete(DeleteBehavior.Cascade);
        });
    }
}
using BakiBook.Application.Interfaces;
using BakiBook.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace BakiBook.Infrastructure.Persistence.Repositories;

public class ProductRepository : IProductRepository
{
    private readonly AppDbContext _dbContext;

    public ProductRepository(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<IReadOnlyList<Product>> GetAllAsync(string ownerId, string? search)
    {
        var query = _dbContext.Products
            .AsNoTracking()
            .Where(p => p.OwnerId == ownerId && !p.IsDeleted);

        if (!string.IsNullOrWhiteSpace(search))
        {
            var term = search.Trim();
            query = query.Where(p => EF.Functions.ILike(p.Name, $"%{term}%"));
        }

        return await query.OrderBy(p => p.Name).ToListAsync();
    }

    public async Task<Product?> GetByIdAsync(string ownerId, Guid id)
    {
        return await _dbContext.Products
            .FirstOrDefaultAsync(p =>
                p.Id == id && p.OwnerId == ownerId && !p.IsDeleted);
    }

    public async Task AddAsync(Product product)
    {
        await _dbContext.Products.AddAsync(product);
        await _dbContext.SaveChangesAsync();
    }

    public async Task UpdateAsync(Product product)
    {
        _dbContext.Products.Update(product);
        await _dbContext.SaveChangesAsync();
    }
}

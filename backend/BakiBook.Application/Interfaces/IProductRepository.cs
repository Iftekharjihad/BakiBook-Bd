using BakiBook.Domain.Entities;

namespace BakiBook.Application.Interfaces;

public interface IProductRepository
{
    Task<IReadOnlyList<Product>> GetAllAsync(string ownerId, string? search);
    Task<Product?> GetByIdAsync(string ownerId, Guid id);
    Task AddAsync(Product product);
    Task UpdateAsync(Product product);
}

using BakiBook.Application.DTOs.Products;

namespace BakiBook.Application.Interfaces;

public interface IProductService
{
    Task<IReadOnlyList<ProductDto>> GetAllAsync(string ownerId, string? search);
    Task<ProductDto> GetByIdAsync(string ownerId, Guid id);
    Task<ProductDto> CreateAsync(string ownerId, CreateProductRequest request);
    Task<ProductDto> UpdateAsync(string ownerId, Guid id, UpdateProductRequest request);
    Task DeleteAsync(string ownerId, Guid id);
}

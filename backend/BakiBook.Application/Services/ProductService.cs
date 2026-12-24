using BakiBook.Application.DTOs.Products;
using BakiBook.Application.Interfaces;
using BakiBook.Domain.Entities;
using FluentValidation;

namespace BakiBook.Application.Services;

public class ProductService : IProductService
{
    private readonly IProductRepository _productRepository;
    private readonly IValidator<CreateProductRequest> _createValidator;
    private readonly IValidator<UpdateProductRequest> _updateValidator;

    public ProductService(
        IProductRepository productRepository,
        IValidator<CreateProductRequest> createValidator,
        IValidator<UpdateProductRequest> updateValidator)
    {
        _productRepository = productRepository;
        _createValidator = createValidator;
        _updateValidator = updateValidator;
    }

    public async Task<IReadOnlyList<ProductDto>> GetAllAsync(string ownerId, string? search)
    {
        var products = await _productRepository.GetAllAsync(ownerId, search);
        return products.Select(ToDto).ToList();
    }

    public async Task<ProductDto> GetByIdAsync(string ownerId, Guid id)
    {
        var product = await GetProductOrThrowAsync(ownerId, id);
        return ToDto(product);
    }

    public async Task<ProductDto> CreateAsync(string ownerId, CreateProductRequest request)
    {
        await _createValidator.ValidateAndThrowAsync(request);

        var product = Product.Create(ownerId, request.Name, request.Unit, request.Price);

        await _productRepository.AddAsync(product);
        return ToDto(product);
    }

    public async Task<ProductDto> UpdateAsync(
        string ownerId, Guid id, UpdateProductRequest request)
    {
        await _updateValidator.ValidateAndThrowAsync(request);

        var product = await GetProductOrThrowAsync(ownerId, id);

        product.Update(request.Name, request.Unit, request.Price);
        await _productRepository.UpdateAsync(product);

        return ToDto(product);
    }

    public async Task DeleteAsync(string ownerId, Guid id)
    {
        var product = await GetProductOrThrowAsync(ownerId, id);
        product.MarkDeleted();
        await _productRepository.UpdateAsync(product);
    }

    private async Task<Product> GetProductOrThrowAsync(string ownerId, Guid id)
    {
        return await _productRepository.GetByIdAsync(ownerId, id)
            ?? throw new KeyNotFoundException("Product pawa jayni.");
    }

    private static ProductDto ToDto(Product product)
    {
        return new ProductDto
        {
            Id = product.Id,
            Name = product.Name,
            Unit = product.Unit,
            Price = product.Price,
            CreatedAtUtc = product.CreatedAtUtc,
            UpdatedAtUtc = product.UpdatedAtUtc
        };
    }
}

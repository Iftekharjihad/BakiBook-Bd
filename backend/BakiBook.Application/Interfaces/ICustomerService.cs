using BakiBook.Application.DTOs.Customers;

namespace BakiBook.Application.Interfaces;

public interface ICustomerService
{
    Task<IReadOnlyList<CustomerDto>> GetAllAsync(string ownerId, string? search);
    Task<CustomerDto> GetByIdAsync(string ownerId, Guid id);
    Task<CustomerDto> CreateAsync(string ownerId, CreateCustomerRequest request);
    Task<CustomerDto> UpdateAsync(string ownerId, Guid id, UpdateCustomerRequest request);
    Task DeleteAsync(string ownerId, Guid id);
}
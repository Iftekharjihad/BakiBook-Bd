using BakiBook.Domain.Entities;

namespace BakiBook.Application.Interfaces;

public interface ICustomerRepository
{
    Task<IReadOnlyList<Customer>> GetAllAsync(string ownerId, string? search);
    Task<Customer?> GetByIdAsync(string ownerId, Guid id);
    Task<bool> ExistsByPhoneAsync(string ownerId, string phone, Guid? excludeCustomerId = null);
    Task AddAsync(Customer customer);
    Task UpdateAsync(Customer customer);
}
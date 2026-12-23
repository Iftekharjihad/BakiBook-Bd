using BakiBook.Application.Interfaces;
using BakiBook.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace BakiBook.Infrastructure.Persistence.Repositories;

public class CustomerRepository : ICustomerRepository
{
    private readonly AppDbContext _dbContext;

    public CustomerRepository(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<IReadOnlyList<Customer>> GetAllAsync(string ownerId, string? search)
    {
        var query = _dbContext.Customers
            .AsNoTracking()
            .Where(c => c.OwnerId == ownerId && !c.IsDeleted);

        if (!string.IsNullOrWhiteSpace(search))
        {
            var term = search.Trim();
            query = query.Where(c =>
                EF.Functions.ILike(c.Name, $"%{term}%") ||
                c.Phone.Contains(term));
        }

        return await query.OrderBy(c => c.Name).ToListAsync();
    }

    public async Task<Customer?> GetByIdAsync(string ownerId, Guid id)
    {
        return await _dbContext.Customers
            .FirstOrDefaultAsync(c =>
                c.Id == id && c.OwnerId == ownerId && !c.IsDeleted);
    }

    public async Task<bool> ExistsByPhoneAsync(
        string ownerId, string phone, Guid? excludeCustomerId = null)
    {
        return await _dbContext.Customers.AnyAsync(c =>
            c.OwnerId == ownerId &&
            c.Phone == phone &&
            !c.IsDeleted &&
            (excludeCustomerId == null || c.Id != excludeCustomerId));
    }

    public async Task AddAsync(Customer customer)
    {
        await _dbContext.Customers.AddAsync(customer);
        await _dbContext.SaveChangesAsync();
    }

    public async Task UpdateAsync(Customer customer)
    {
        _dbContext.Customers.Update(customer);
        await _dbContext.SaveChangesAsync();
    }
}
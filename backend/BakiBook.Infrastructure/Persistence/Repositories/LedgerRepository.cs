using BakiBook.Application.Interfaces;
using BakiBook.Domain.Entities;
using BakiBook.Domain.Enums;
using Microsoft.EntityFrameworkCore;

namespace BakiBook.Infrastructure.Persistence.Repositories;

public class LedgerRepository : ILedgerRepository
{
    private readonly AppDbContext _dbContext;

    public LedgerRepository(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<IReadOnlyList<LedgerEntry>> GetByCustomerAsync(
        string ownerId, Guid customerId)
    {
        return await _dbContext.LedgerEntries
            .AsNoTracking()
            .Where(e =>
                e.OwnerId == ownerId &&
                e.CustomerId == customerId &&
                !e.IsDeleted)
            .OrderByDescending(e => e.EntryDate)
            .ThenByDescending(e => e.CreatedAtUtc)
            .ToListAsync();
    }

    public async Task<LedgerEntry?> GetByIdAsync(string ownerId, Guid entryId)
    {
        return await _dbContext.LedgerEntries
            .FirstOrDefaultAsync(e =>
                e.Id == entryId && e.OwnerId == ownerId && !e.IsDeleted);
    }

    public async Task<IReadOnlyDictionary<Guid, decimal>> GetNetTotalsByCustomerAsync(
        string ownerId)
    {
        var totals = await _dbContext.LedgerEntries
            .AsNoTracking()
            .Where(e => e.OwnerId == ownerId && !e.IsDeleted)
            .GroupBy(e => e.CustomerId)
            .Select(g => new
            {
                CustomerId = g.Key,
                Net = g.Sum(e =>
                    e.Type == LedgerEntryType.Credit ? e.Amount : -e.Amount)
            })
            .ToListAsync();

        return totals.ToDictionary(t => t.CustomerId, t => t.Net);
    }
    public async Task<IReadOnlyList<LedgerEntry>> GetAllByOwnerAsync(string ownerId)
    {
        return await _dbContext.LedgerEntries
            .AsNoTracking()
            .Where(e => e.OwnerId == ownerId && !e.IsDeleted)
            .ToListAsync();
    }

    public async Task AddAsync(LedgerEntry entry)
    {
        await _dbContext.LedgerEntries.AddAsync(entry);
        await _dbContext.SaveChangesAsync();
    }

    public async Task UpdateAsync(LedgerEntry entry)
    {
        _dbContext.LedgerEntries.Update(entry);
        await _dbContext.SaveChangesAsync();
    }
}
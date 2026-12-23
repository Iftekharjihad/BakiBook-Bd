using BakiBook.Domain.Entities;

namespace BakiBook.Application.Interfaces;

public interface ILedgerRepository
{
    Task<IReadOnlyList<LedgerEntry>> GetByCustomerAsync(string ownerId, Guid customerId);
    Task<LedgerEntry?> GetByIdAsync(string ownerId, Guid entryId);
    Task<IReadOnlyDictionary<Guid, decimal>> GetNetTotalsByCustomerAsync(string ownerId);
    Task<IReadOnlyList<LedgerEntry>> GetAllByOwnerAsync(string ownerId);
    Task AddAsync(LedgerEntry entry);
    Task UpdateAsync(LedgerEntry entry);
}
using BakiBook.Application.DTOs.Ledger;

namespace BakiBook.Application.Interfaces;

public interface ILedgerService
{
    Task<CustomerLedgerDto> GetCustomerLedgerAsync(string ownerId, Guid customerId);
    Task<CreateLedgerEntryResponse> CreateEntryAsync(
        string ownerId, Guid customerId, CreateLedgerEntryRequest request);
    Task DeleteEntryAsync(string ownerId, Guid entryId);
}
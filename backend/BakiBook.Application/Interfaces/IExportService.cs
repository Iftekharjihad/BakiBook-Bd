namespace BakiBook.Application.Interfaces;

public interface IExportService
{
    Task<(string FileName, byte[] Content)> GetCustomersCsvAsync(string ownerId);
    Task<(string FileName, byte[] Content)> GetCustomerLedgerCsvAsync(
        string ownerId, Guid customerId);
}

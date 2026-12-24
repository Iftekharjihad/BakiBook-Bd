using BakiBook.Application.Interfaces;
using System.Globalization;
using System.Text;

namespace BakiBook.Application.Services;

public class ExportService : IExportService
{
    private readonly ICustomerService _customerService;
    private readonly ILedgerService _ledgerService;

    public ExportService(ICustomerService customerService, ILedgerService ledgerService)
    {
        _customerService = customerService;
        _ledgerService = ledgerService;
    }

    public async Task<(string FileName, byte[] Content)> GetCustomersCsvAsync(string ownerId)
    {
        var customers = await _customerService.GetAllAsync(ownerId, null);
        var csv = CsvExportBuilder.BuildCustomersCsv(customers);

        // Bangladesh time (UTC+6) onujayi aajker tarikh file name-e.
        var today = DateTime.UtcNow.AddHours(6);
        var fileName = "bakibook-customers-" +
            today.ToString("yyyyMMdd", CultureInfo.InvariantCulture) + ".csv";

        return (fileName, ToCsvBytes(csv));
    }

    public async Task<(string FileName, byte[] Content)> GetCustomerLedgerCsvAsync(
        string ownerId, Guid customerId)
    {
        var ledger = await _ledgerService.GetCustomerLedgerAsync(ownerId, customerId);
        var csv = CsvExportBuilder.BuildLedgerCsv(ledger);

        var fileName = $"bakibook-ledger-{Sanitize(ledger.Phone)}.csv";

        return (fileName, ToCsvBytes(csv));
    }

    // UTF-8 BOM (EF BB BF) age bosale Excel Bangla lekha thik moto khule.
    private static byte[] ToCsvBytes(string csv)
    {
        var bom = new byte[] { 0xEF, 0xBB, 0xBF };
        var content = Encoding.UTF8.GetBytes(csv);

        var bytes = new byte[bom.Length + content.Length];
        bom.CopyTo(bytes, 0);
        content.CopyTo(bytes, bom.Length);
        return bytes;
    }

    private static string Sanitize(string value)
    {
        var sanitized = new string(value
            .Where(c => char.IsLetterOrDigit(c) || c == '-' || c == '_')
            .ToArray());

        return string.IsNullOrEmpty(sanitized) ? "customer" : sanitized;
    }
}

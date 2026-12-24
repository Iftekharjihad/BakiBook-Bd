using BakiBook.Application.DTOs.Customers;
using BakiBook.Application.DTOs.Ledger;
using System.Globalization;
using System.Text;

namespace BakiBook.Application.Services;

public static class CsvExportBuilder
{
    public static string BuildCustomersCsv(IReadOnlyList<CustomerDto> customers)
    {
        var builder = new StringBuilder();
        AppendRow(builder, "Name", "Phone", "Address",
            "Opening Due (BDT)", "Current Balance (BDT)");

        foreach (var customer in customers)
        {
            AppendRow(builder,
                customer.Name,
                customer.Phone,
                customer.Address ?? string.Empty,
                FormatAmount(customer.OpeningDue),
                FormatAmount(customer.CurrentBalance));
        }

        return builder.ToString();
    }

    public static string BuildLedgerCsv(CustomerLedgerDto ledger)
    {
        var builder = new StringBuilder();
        AppendRow(builder, "Date", "Type", "Amount (BDT)", "Note",
            "Running Balance (BDT)");

        var runningBalance = ledger.OpeningDue;

        if (ledger.OpeningDue > 0)
        {
            AppendRow(builder,
                string.Empty,
                "Opening Due",
                FormatAmount(ledger.OpeningDue),
                string.Empty,
                FormatAmount(runningBalance));
        }

        // Purono entry age (chronological), jate running balance thik thake.
        var entries = ledger.Entries
            .OrderBy(e => e.EntryDate)
            .ThenBy(e => e.CreatedAtUtc);

        foreach (var entry in entries)
        {
            var isPayment = string.Equals(
                entry.Type, "Payment", StringComparison.OrdinalIgnoreCase);

            runningBalance += isPayment ? -entry.Amount : entry.Amount;

            AppendRow(builder,
                entry.EntryDate.ToString("yyyy-MM-dd", CultureInfo.InvariantCulture),
                isPayment ? "Payment" : "Credit",
                FormatAmount(entry.Amount),
                entry.Note ?? string.Empty,
                FormatAmount(runningBalance));
        }

        return builder.ToString();
    }

    private static string FormatAmount(decimal amount)
    {
        return amount.ToString("0.00", CultureInfo.InvariantCulture);
    }

    private static void AppendRow(StringBuilder builder, params string[] fields)
    {
        builder.Append(string.Join(",", fields.Select(Escape)));
        builder.Append("\r\n");
    }

    // Comma, quote ba newline thakle field-ke quote diye ghire dite hoy,
    // ar bhitore quote thakle double kore dite hoy (CSV niyom).
    private static string Escape(string field)
    {
        if (field.Contains(',') || field.Contains('"') ||
            field.Contains('\n') || field.Contains('\r'))
        {
            return "\"" + field.Replace("\"", "\"\"") + "\"";
        }

        return field;
    }
}

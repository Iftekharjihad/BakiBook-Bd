using BakiBook.Application.DTOs.Customers;
using BakiBook.Application.DTOs.Ledger;
using BakiBook.Application.Services;

namespace BakiBook.Tests;

public class CsvExportBuilderTests
{
    private static string[] Lines(string csv)
    {
        return csv.Split("\r\n", StringSplitOptions.RemoveEmptyEntries);
    }

    [Fact]
    public void CustomersCsv_HasHeaderAndFormattedAmounts()
    {
        var customers = new[]
        {
            new CustomerDto
            {
                Id = Guid.NewGuid(),
                Name = "Rahim Uddin",
                Phone = "01712345678",
                Address = "Mirpur, Dhaka",
                OpeningDue = 1500,
                CurrentBalance = 2100.5m
            }
        };

        var lines = Lines(CsvExportBuilder.BuildCustomersCsv(customers));

        Assert.Equal(
            "Name,Phone,Address,Opening Due (BDT),Current Balance (BDT)", lines[0]);
        // Address-e comma ache bole quote diye ghera.
        Assert.Equal(
            "Rahim Uddin,01712345678,\"Mirpur, Dhaka\",1500.00,2100.50", lines[1]);
    }

    [Fact]
    public void CustomersCsv_EscapesQuotesAndNewlines()
    {
        var customers = new[]
        {
            new CustomerDto
            {
                Id = Guid.NewGuid(),
                Name = "Karim \"Bhai\"",
                Phone = "01812345678",
                Address = "House 5\nRoad 2",
                OpeningDue = 0,
                CurrentBalance = 0
            }
        };

        var csv = CsvExportBuilder.BuildCustomersCsv(customers);

        Assert.Contains("\"Karim \"\"Bhai\"\"\"", csv);
        Assert.Contains("\"House 5\nRoad 2\"", csv);
    }

    [Fact]
    public void CustomersCsv_EmptyList_OnlyHeader()
    {
        var lines = Lines(CsvExportBuilder.BuildCustomersCsv([]));

        Assert.Single(lines);
    }

    [Fact]
    public void LedgerCsv_OpeningRowFirst_ThenRunningBalance()
    {
        var ledger = new CustomerLedgerDto
        {
            CustomerId = Guid.NewGuid(),
            CustomerName = "Rahim Uddin",
            Phone = "01712345678",
            OpeningDue = 1500,
            Entries =
            [
                // Notun entry age diyechi, output-e purono ta age ashte hobe.
                new LedgerEntryDto
                {
                    Id = Guid.NewGuid(),
                    Type = "Payment",
                    Amount = 200,
                    Note = "Cash",
                    EntryDate = new DateOnly(2026, 12, 20),
                    CreatedAtUtc = new DateTime(2026, 12, 20, 10, 0, 0, DateTimeKind.Utc)
                },
                new LedgerEntryDto
                {
                    Id = Guid.NewGuid(),
                    Type = "Credit",
                    Amount = 500,
                    Note = "Chal, dal",
                    EntryDate = new DateOnly(2026, 12, 10),
                    CreatedAtUtc = new DateTime(2026, 12, 10, 10, 0, 0, DateTimeKind.Utc)
                }
            ]
        };

        var lines = Lines(CsvExportBuilder.BuildLedgerCsv(ledger));

        Assert.Equal("Date,Type,Amount (BDT),Note,Running Balance (BDT)", lines[0]);
        Assert.Equal(",Opening Due,1500.00,,1500.00", lines[1]);
        Assert.Equal("2026-12-10,Credit,500.00,\"Chal, dal\",2000.00", lines[2]);
        Assert.Equal("2026-12-20,Payment,200.00,Cash,1800.00", lines[3]);
    }

    [Fact]
    public void LedgerCsv_NoOpeningRow_WhenOpeningDueIsZero()
    {
        var ledger = new CustomerLedgerDto
        {
            CustomerId = Guid.NewGuid(),
            CustomerName = "Rahim Uddin",
            Phone = "01712345678",
            OpeningDue = 0,
            Entries =
            [
                new LedgerEntryDto
                {
                    Id = Guid.NewGuid(),
                    Type = "Credit",
                    Amount = 300,
                    Note = null,
                    EntryDate = new DateOnly(2026, 12, 5),
                    CreatedAtUtc = new DateTime(2026, 12, 5, 10, 0, 0, DateTimeKind.Utc)
                }
            ]
        };

        var lines = Lines(CsvExportBuilder.BuildLedgerCsv(ledger));

        Assert.Equal(2, lines.Length);
        Assert.Equal("2026-12-05,Credit,300.00,,300.00", lines[1]);
    }
}

using BakiBook.Application.DTOs.Dashboard;
using BakiBook.Application.Interfaces;
using BakiBook.Domain.Enums;

namespace BakiBook.Application.Services;

public class DashboardService : IDashboardService
{
    private readonly ICustomerRepository _customerRepository;
    private readonly ILedgerRepository _ledgerRepository;

    public DashboardService(
        ICustomerRepository customerRepository,
        ILedgerRepository ledgerRepository)
    {
        _customerRepository = customerRepository;
        _ledgerRepository = ledgerRepository;
    }

    public async Task<DashboardDto> GetDashboardAsync(string ownerId)
    {
        var today = DateOnly.FromDateTime(DateTime.UtcNow.AddHours(6));

        var customers = await _customerRepository.GetAllAsync(ownerId, null);
        var entries = await _ledgerRepository.GetAllByOwnerAsync(ownerId);
        var entriesByCustomer = entries
            .GroupBy(e => e.CustomerId)
            .ToDictionary(g => g.Key, g => g.ToList());

        var overdue = new List<OverdueCustomerDto>();
        var customersWithDue = 0;
        var totalOutstanding = 0m;

        foreach (var customer in customers)
        {
            var customerEntries = entriesByCustomer.GetValueOrDefault(customer.Id) ?? [];
            var balance = LedgerCalculator.CalculateBalance(
                customer.OpeningDue, customerEntries);

            if (balance > 0)
            {
                customersWithDue++;
                totalOutstanding += balance;
            }

            var lastPaymentDate = customerEntries
                .Where(e => e.Type == LedgerEntryType.Payment)
                .Select(e => (DateOnly?)e.EntryDate)
                .Max();

            var createdDate = DateOnly.FromDateTime(customer.CreatedAtUtc.AddHours(6));

            if (OverdueCalculator.IsOverdue(balance, lastPaymentDate, createdDate, today))
            {
                overdue.Add(new OverdueCustomerDto
                {
                    CustomerId = customer.Id,
                    Name = customer.Name,
                    Phone = customer.Phone,
                    CurrentBalance = balance,
                    LastPaymentDate = lastPaymentDate,
                    DaysSinceLastPayment = OverdueCalculator.DaysSinceLastPayment(
                        lastPaymentDate, createdDate, today)
                });
            }
        }

        var thisMonthEntries = entries.Where(e =>
            e.EntryDate.Year == today.Year && e.EntryDate.Month == today.Month);

        return new DashboardDto
        {
            TotalCustomers = customers.Count,
            CustomersWithDue = customersWithDue,
            TotalOutstanding = totalOutstanding,
            TotalCreditThisMonth = thisMonthEntries
                .Where(e => e.Type == LedgerEntryType.Credit)
                .Sum(e => e.Amount),
            TotalPaymentThisMonth = thisMonthEntries
                .Where(e => e.Type == LedgerEntryType.Payment)
                .Sum(e => e.Amount),
            OverdueCustomers = overdue
                .OrderByDescending(o => o.CurrentBalance)
                .ToList()
        };
    }
}
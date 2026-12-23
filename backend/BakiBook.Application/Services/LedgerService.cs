using BakiBook.Application.DTOs.Ledger;
using BakiBook.Application.Interfaces;
using BakiBook.Domain.Entities;
using BakiBook.Domain.Enums;
using FluentValidation;
using System.Globalization;

namespace BakiBook.Application.Services;

public class LedgerService : ILedgerService
{
    private readonly ICustomerRepository _customerRepository;
    private readonly ILedgerRepository _ledgerRepository;
    private readonly IValidator<CreateLedgerEntryRequest> _validator;

    public LedgerService(
        ICustomerRepository customerRepository,
        ILedgerRepository ledgerRepository,
        IValidator<CreateLedgerEntryRequest> validator)
    {
        _customerRepository = customerRepository;
        _ledgerRepository = ledgerRepository;
        _validator = validator;
    }

    public async Task<CustomerLedgerDto> GetCustomerLedgerAsync(
        string ownerId, Guid customerId)
    {
        var customer = await GetCustomerOrThrowAsync(ownerId, customerId);
        var entries = await _ledgerRepository.GetByCustomerAsync(ownerId, customerId);

        return new CustomerLedgerDto
        {
            CustomerId = customer.Id,
            CustomerName = customer.Name,
            Phone = customer.Phone,
            OpeningDue = customer.OpeningDue,
            TotalCredit = entries
                .Where(e => e.Type == LedgerEntryType.Credit)
                .Sum(e => e.Amount),
            TotalPayment = entries
                .Where(e => e.Type == LedgerEntryType.Payment)
                .Sum(e => e.Amount),
            CurrentBalance = LedgerCalculator.CalculateBalance(
                customer.OpeningDue, entries),
            Entries = entries.Select(ToDto).ToList()
        };
    }

    public async Task<CreateLedgerEntryResponse> CreateEntryAsync(
        string ownerId, Guid customerId, CreateLedgerEntryRequest request)
    {
        await _validator.ValidateAndThrowAsync(request);

        var customer = await GetCustomerOrThrowAsync(ownerId, customerId);
        var type = Enum.Parse<LedgerEntryType>(request.Type, ignoreCase: true);

        var existingEntries = await _ledgerRepository
            .GetByCustomerAsync(ownerId, customerId);
        var currentBalance = LedgerCalculator.CalculateBalance(
            customer.OpeningDue, existingEntries);

        if (type == LedgerEntryType.Payment && request.Amount > currentBalance)
        {
            throw new InvalidOperationException(
                $"Payment current baki-r cheye beshi hote parbe na. " +
                $"Current baki: {currentBalance.ToString("0.00", CultureInfo.InvariantCulture)} taka.");
        }

        var entry = LedgerEntry.Create(
            customerId, ownerId, type, request.Amount, request.Note, request.EntryDate);

        await _ledgerRepository.AddAsync(entry);

        var newBalance = type == LedgerEntryType.Credit
            ? currentBalance + request.Amount
            : currentBalance - request.Amount;

        return new CreateLedgerEntryResponse
        {
            Entry = ToDto(entry),
            CurrentBalance = newBalance
        };
    }

    public async Task DeleteEntryAsync(string ownerId, Guid entryId)
    {
        var entry = await _ledgerRepository.GetByIdAsync(ownerId, entryId)
            ?? throw new KeyNotFoundException("Entry pawa jayni.");

        entry.MarkDeleted();
        await _ledgerRepository.UpdateAsync(entry);
    }

    private async Task<Customer> GetCustomerOrThrowAsync(string ownerId, Guid customerId)
    {
        return await _customerRepository.GetByIdAsync(ownerId, customerId)
            ?? throw new KeyNotFoundException("Customer pawa jayni.");
    }

    private static LedgerEntryDto ToDto(LedgerEntry entry)
    {
        return new LedgerEntryDto
        {
            Id = entry.Id,
            CustomerId = entry.CustomerId,
            Type = entry.Type.ToString(),
            Amount = entry.Amount,
            Note = entry.Note,
            EntryDate = entry.EntryDate,
            CreatedAtUtc = entry.CreatedAtUtc
        };
    }
}
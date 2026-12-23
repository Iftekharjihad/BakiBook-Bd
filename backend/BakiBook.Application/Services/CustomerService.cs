using BakiBook.Application.DTOs.Customers;
using BakiBook.Application.Interfaces;
using BakiBook.Domain.Entities;
using FluentValidation;

namespace BakiBook.Application.Services;

public class CustomerService : ICustomerService
{
    private readonly ICustomerRepository _customerRepository;
    private readonly ILedgerRepository _ledgerRepository;
    private readonly IValidator<CreateCustomerRequest> _createValidator;
    private readonly IValidator<UpdateCustomerRequest> _updateValidator;

    public CustomerService(
        ICustomerRepository customerRepository,
        ILedgerRepository ledgerRepository,
        IValidator<CreateCustomerRequest> createValidator,
        IValidator<UpdateCustomerRequest> updateValidator)
    {
        _customerRepository = customerRepository;
        _ledgerRepository = ledgerRepository;
        _createValidator = createValidator;
        _updateValidator = updateValidator;
    }

    public async Task<IReadOnlyList<CustomerDto>> GetAllAsync(string ownerId, string? search)
    {
        var customers = await _customerRepository.GetAllAsync(ownerId, search);
        var netTotals = await _ledgerRepository.GetNetTotalsByCustomerAsync(ownerId);

        return customers
            .Select(c => ToDto(c, c.OpeningDue + netTotals.GetValueOrDefault(c.Id)))
            .ToList();
    }

    public async Task<CustomerDto> GetByIdAsync(string ownerId, Guid id)
    {
        var customer = await GetCustomerOrThrowAsync(ownerId, id);
        var netTotals = await _ledgerRepository.GetNetTotalsByCustomerAsync(ownerId);
        return ToDto(customer, customer.OpeningDue + netTotals.GetValueOrDefault(id));
    }

    public async Task<CustomerDto> CreateAsync(string ownerId, CreateCustomerRequest request)
    {
        await _createValidator.ValidateAndThrowAsync(request);
        await EnsurePhoneIsUniqueAsync(ownerId, request.Phone);

        var customer = Customer.Create(
            ownerId, request.Name, request.Phone, request.Address, request.OpeningDue);

        await _customerRepository.AddAsync(customer);
        return ToDto(customer, customer.OpeningDue);
    }

    public async Task<CustomerDto> UpdateAsync(
        string ownerId, Guid id, UpdateCustomerRequest request)
    {
        await _updateValidator.ValidateAndThrowAsync(request);

        var customer = await GetCustomerOrThrowAsync(ownerId, id);
        await EnsurePhoneIsUniqueAsync(ownerId, request.Phone, id);

        customer.Update(request.Name, request.Phone, request.Address, request.OpeningDue);
        await _customerRepository.UpdateAsync(customer);

        var netTotals = await _ledgerRepository.GetNetTotalsByCustomerAsync(ownerId);
        return ToDto(customer, customer.OpeningDue + netTotals.GetValueOrDefault(id));
    }

    public async Task DeleteAsync(string ownerId, Guid id)
    {
        var customer = await GetCustomerOrThrowAsync(ownerId, id);
        customer.MarkDeleted();
        await _customerRepository.UpdateAsync(customer);
    }

    private async Task<Customer> GetCustomerOrThrowAsync(string ownerId, Guid id)
    {
        return await _customerRepository.GetByIdAsync(ownerId, id)
            ?? throw new KeyNotFoundException("Customer pawa jayni.");
    }

    private async Task EnsurePhoneIsUniqueAsync(
        string ownerId, string phone, Guid? excludeCustomerId = null)
    {
        var exists = await _customerRepository.ExistsByPhoneAsync(
            ownerId, phone.Trim(), excludeCustomerId);

        if (exists)
            throw new InvalidOperationException(
                "Ei mobile number diye already ekjon customer ache.");
    }

    private static CustomerDto ToDto(Customer customer, decimal currentBalance)
    {
        return new CustomerDto
        {
            Id = customer.Id,
            Name = customer.Name,
            Phone = customer.Phone,
            Address = customer.Address,
            OpeningDue = customer.OpeningDue,
            CurrentBalance = currentBalance,
            CreatedAtUtc = customer.CreatedAtUtc,
            UpdatedAtUtc = customer.UpdatedAtUtc
        };
    }
}
using BakiBook.Application.DTOs.Customers;
using BakiBook.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace BakiBook.Api.Controllers;

[Authorize]
[ApiController]
[Route("api/customers")]
public class CustomersController : ControllerBase
{
    private readonly ICustomerService _customerService;

    public CustomersController(ICustomerService customerService)
    {
        _customerService = customerService;
    }

    // Staff holeo dokan-er data-i dekhbe: shopOwnerId claim-e malik-er Id thake.
    private string OwnerId => User.ShopOwnerId();

    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<CustomerDto>>> GetAll(
        [FromQuery] string? search)
    {
        var customers = await _customerService.GetAllAsync(OwnerId, search);
        return Ok(customers);
    }

    [HttpGet("{id:guid}")]
    public async Task<ActionResult<CustomerDto>> GetById(Guid id)
    {
        var customer = await _customerService.GetByIdAsync(OwnerId, id);
        return Ok(customer);
    }

    [HttpPost]
    public async Task<ActionResult<CustomerDto>> Create(CreateCustomerRequest request)
    {
        var customer = await _customerService.CreateAsync(OwnerId, request);
        return CreatedAtAction(nameof(GetById), new { id = customer.Id }, customer);
    }

    [HttpPut("{id:guid}")]
    public async Task<ActionResult<CustomerDto>> Update(
        Guid id, UpdateCustomerRequest request)
    {
        var customer = await _customerService.UpdateAsync(OwnerId, id, request);
        return Ok(customer);
    }

    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> Delete(Guid id)
    {
        // Staff customer delete korte parbe na, sudhu malik parbe.
        if (User.IsStaff()) return Forbid();
        await _customerService.DeleteAsync(OwnerId, id);
        return NoContent();
    }
}
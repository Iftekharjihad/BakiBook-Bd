using BakiBook.Application.DTOs.Customers;
using FluentValidation;

namespace BakiBook.Application.Validators.Customers;

public abstract class CustomerRequestValidator<T> : AbstractValidator<T>
    where T : ICustomerRequest
{
    protected CustomerRequestValidator()
    {
        RuleFor(x => x.Name)
            .NotEmpty().WithMessage("Customer-er naam din.")
            .MaximumLength(100);

        RuleFor(x => x.Phone)
            .NotEmpty().WithMessage("Mobile number din.")
            .Matches(@"^01[3-9][0-9]{8}$")
            .WithMessage("Valid Bangladeshi mobile number din (01XXXXXXXXX).");

        RuleFor(x => x.Address).MaximumLength(200);

        RuleFor(x => x.OpeningDue)
            .GreaterThanOrEqualTo(0).WithMessage("Opening baki negative hote parbe na.")
            .LessThanOrEqualTo(10_000_000).WithMessage("Opening baki onek beshi hoye geche.");
    }
}

public class CreateCustomerRequestValidator
    : CustomerRequestValidator<CreateCustomerRequest>
{ }

public class UpdateCustomerRequestValidator
    : CustomerRequestValidator<UpdateCustomerRequest>
{ }
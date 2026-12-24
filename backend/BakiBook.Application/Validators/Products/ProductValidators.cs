using BakiBook.Application.DTOs.Products;
using FluentValidation;

namespace BakiBook.Application.Validators.Products;

public abstract class ProductRequestValidator<T> : AbstractValidator<T>
    where T : IProductRequest
{
    protected ProductRequestValidator()
    {
        RuleFor(x => x.Name)
            .NotEmpty().WithMessage("Product-er naam din.")
            .MaximumLength(100);

        RuleFor(x => x.Unit)
            .NotEmpty().WithMessage("Unit din (jemon: kg, litre, piece).")
            .MaximumLength(20);

        RuleFor(x => x.Price)
            .GreaterThan(0).WithMessage("Daam 0-er cheye beshi hote hobe.")
            .LessThanOrEqualTo(10_000_000).WithMessage("Daam onek beshi hoye geche.");
    }
}

public class CreateProductRequestValidator
    : ProductRequestValidator<CreateProductRequest>
{ }

public class UpdateProductRequestValidator
    : ProductRequestValidator<UpdateProductRequest>
{ }

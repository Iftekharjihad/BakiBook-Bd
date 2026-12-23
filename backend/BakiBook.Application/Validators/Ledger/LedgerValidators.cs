using BakiBook.Application.DTOs.Ledger;
using FluentValidation;

namespace BakiBook.Application.Validators.Ledger;

public class CreateLedgerEntryRequestValidator
    : AbstractValidator<CreateLedgerEntryRequest>
{
    public CreateLedgerEntryRequestValidator()
    {
        RuleFor(x => x.Type)
            .Must(type =>
                string.Equals(type, "Credit", StringComparison.OrdinalIgnoreCase) ||
                string.Equals(type, "Payment", StringComparison.OrdinalIgnoreCase))
            .WithMessage("Type hote hobe Credit ba Payment.");

        RuleFor(x => x.Amount)
            .GreaterThan(0).WithMessage("Amount 0-er beshi hote hobe.")
            .LessThanOrEqualTo(10_000_000).WithMessage("Amount onek beshi hoye geche.");

        RuleFor(x => x.Note).MaximumLength(200);

        RuleFor(x => x.EntryDate)
            .Must(date => date.Year >= 2000)
            .WithMessage("Valid date din.")
            .Must(date => date <= TodayInBangladesh())
            .WithMessage("Bhabishyater date deya jabe na.");
    }

    private static DateOnly TodayInBangladesh()
    {
        // Bangladesh UTC+6, daylight saving nai.
        return DateOnly.FromDateTime(DateTime.UtcNow.AddHours(6));
    }
}
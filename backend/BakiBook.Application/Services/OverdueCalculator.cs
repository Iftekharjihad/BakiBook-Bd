namespace BakiBook.Application.Services;

public static class OverdueCalculator
{
    public const int OverdueAfterDays = 30;

    public static bool IsOverdue(
        decimal currentBalance,
        DateOnly? lastPaymentDate,
        DateOnly customerCreatedDate,
        DateOnly today)
    {
        if (currentBalance <= 0) return false;

        var referenceDate = lastPaymentDate ?? customerCreatedDate;
        return today.DayNumber - referenceDate.DayNumber >= OverdueAfterDays;
    }

    public static int DaysSinceLastPayment(
        DateOnly? lastPaymentDate,
        DateOnly customerCreatedDate,
        DateOnly today)
    {
        var referenceDate = lastPaymentDate ?? customerCreatedDate;
        return Math.Max(0, today.DayNumber - referenceDate.DayNumber);
    }
}
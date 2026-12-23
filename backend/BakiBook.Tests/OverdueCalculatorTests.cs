using BakiBook.Application.Services;

namespace BakiBook.Tests;

public class OverdueCalculatorTests
{
    private static readonly DateOnly Today = new(2026, 12, 23);

    [Fact]
    public void NotOverdue_WhenBalanceIsZero()
    {
        var result = OverdueCalculator.IsOverdue(
            0, new DateOnly(2026, 1, 1), new DateOnly(2026, 1, 1), Today);

        Assert.False(result);
    }

    [Fact]
    public void Overdue_WhenLastPaymentWasOver30DaysAgo()
    {
        var result = OverdueCalculator.IsOverdue(
            500, new DateOnly(2026, 11, 1), new DateOnly(2026, 10, 1), Today);

        Assert.True(result);
    }

    [Fact]
    public void NotOverdue_WhenPaymentWasRecent()
    {
        var result = OverdueCalculator.IsOverdue(
            500, new DateOnly(2026, 12, 20), new DateOnly(2026, 10, 1), Today);

        Assert.False(result);
    }

    [Fact]
    public void Overdue_WhenNeverPaidAndCustomerIsOld()
    {
        var result = OverdueCalculator.IsOverdue(
            500, null, new DateOnly(2026, 11, 1), Today);

        Assert.True(result);
    }

    [Fact]
    public void NotOverdue_WhenNeverPaidButCustomerIsNew()
    {
        var result = OverdueCalculator.IsOverdue(
            500, null, new DateOnly(2026, 12, 20), Today);

        Assert.False(result);
    }
}
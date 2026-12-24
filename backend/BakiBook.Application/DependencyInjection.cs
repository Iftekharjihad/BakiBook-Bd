using BakiBook.Application.Interfaces;
using BakiBook.Application.Services;
using FluentValidation;
using Microsoft.Extensions.DependencyInjection;

namespace BakiBook.Application;

public static class DependencyInjection
{
    public static IServiceCollection AddApplication(this IServiceCollection services)
    {
        services.AddValidatorsFromAssembly(typeof(DependencyInjection).Assembly);
        services.AddScoped<ICustomerService, CustomerService>();
        services.AddScoped<ILedgerService, LedgerService>();
        services.AddScoped<IDashboardService, DashboardService>();
        services.AddScoped<IProductService, ProductService>();
        services.AddScoped<IReportService, ReportService>();
        services.AddScoped<IExportService, ExportService>();
        return services;
    }
}
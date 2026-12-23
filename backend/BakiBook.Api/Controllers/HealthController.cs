using Microsoft.AspNetCore.Mvc;

namespace BakiBook.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class HealthController : ControllerBase
{
    [HttpGet]
    public IActionResult Get()
    {
        return Ok(new
        {
            status = "ok",
            app = "BakiBook API",
            serverTimeUtc = DateTime.UtcNow
        });
    }
}
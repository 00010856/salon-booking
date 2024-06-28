using Microsoft.EntityFrameworkCore;
using SalonBooking.API.Data;

namespace SalonBooking.API.Tests;

internal static class Helper
{
    internal static ApplicationDbContext CreateContext()
    {
        var options = new DbContextOptionsBuilder<ApplicationDbContext>()
            .UseInMemoryDatabase(Guid.NewGuid().ToString())  // Use a unique name for each test
            .Options;

        return new ApplicationDbContext(options);
    }
}

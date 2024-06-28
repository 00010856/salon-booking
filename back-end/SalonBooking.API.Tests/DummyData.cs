using SalonBooking.API.Models.Entities;

namespace SalonBooking.API.Tests;

/// <summary>
/// A static class used to generate some data that is not related to the test, but needed
/// </summary>
internal static class DummyData
{
    internal static Salon SampleSalon = new()
    {
        Id = 1,
        Description = "A nice and friendly place that always listen to clients.",
        Title = "Beauty Me",
        CreatedAt = DateTime.Now.AddYears(-3),
    };
}

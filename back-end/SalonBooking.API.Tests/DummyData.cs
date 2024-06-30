using SalonBooking.API.Models.Entities;

namespace SalonBooking.API.Tests;

/// <summary>
/// A static class used to generate some data that is not related to the test, but needed
/// </summary>
internal class DummyData
{
    internal Salon SampleSalon => new()
    {
        Id = new Random().Next(1, int.MaxValue),
        Description = "A nice and friendly place that always listen to clients.",
        Title = "Beauty Me",
        CreatedAt = DateTime.UtcNow.AddYears(-3),
    };
}

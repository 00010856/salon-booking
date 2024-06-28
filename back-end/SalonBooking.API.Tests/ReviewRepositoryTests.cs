using AutoMapper;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using SalonBooking.API.Data;
using SalonBooking.API.Models.Entities;
using SalonBooking.API.Models.Request;
using SalonBooking.API.Models.Response;
using SalonBooking.API.Repository;

namespace SalonBooking.API.Tests;

/// <summary>
/// A Unit test class that tests Reviews functionality
/// </summary>
public class ReviewRepositoryTests : IClassFixture<WebApplicationFactory<Program>>
{
    private readonly WebApplicationFactory<Program> _factory;
    private readonly IMapper _mapper;

    public ReviewRepositoryTests(WebApplicationFactory<Program> factory)
    {
        _factory = factory;

        using var scope = _factory.Services.CreateScope();
        var services = scope.ServiceProvider;
        _mapper = services.GetRequiredService<IMapper>();
    }

    [Fact]
    public async Task Valid_Review_Is_Added_To_Db()
    {
        // Arrange
        int expectedReviewsAmount = 1;
        Salon salon = DummyData.SampleSalon;

        var contextOptions = new DbContextOptionsBuilder<ApplicationDbContext>().UseInMemoryDatabase($"DB_{nameof(Valid_Review_Is_Added_To_Db)}").Options;  // unique name for a db
        using var context = new ApplicationDbContext(contextOptions);

        // Add salon to the db (needed later to attach a review to it).
        context.Salons.Add(salon);
        context.SaveChanges();

        ReviewCreateRequest validReview = new()
        {
            Title = "My favorite salon",
            Description = "I've been going to this salon for 5 years, and it is the best",
            Score = 5
        };

        ReviewRepository sut = new(context, _mapper);

        // Act
        GeneralResponse response = await sut.AddReviewAsync(salon.Id, validReview);
        int actualReviewsAmount = context.Reviews.Count();
        Review review = context.Reviews.First();

        // Assert
        Assert.Equal(expectedReviewsAmount, actualReviewsAmount);
        Assert.NotNull(review);
        Assert.Equal(validReview.Title, review.Title);
        Assert.Equal(validReview.Description, review.Description);
        Assert.Equal(1, review.Id);
    }
}

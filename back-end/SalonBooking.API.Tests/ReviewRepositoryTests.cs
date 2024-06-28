using AutoMapper;
using FluentValidation;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using SalonBooking.API.Data;
using SalonBooking.API.Models.Entities;
using SalonBooking.API.Models.Request;
using SalonBooking.API.Models.Response;
using SalonBooking.API.Repository;
using System.Linq;

namespace SalonBooking.API.Tests;

/// <summary>
/// A Unit test class that tests Reviews functionality
/// </summary>
public class ReviewRepositoryTests : IClassFixture<WebApplicationFactory<Program>>
{
    private readonly IMapper _mapper;
    private readonly IValidator<Review> _validator;

    public ReviewRepositoryTests(WebApplicationFactory<Program> factory)
    {
        using var scope = factory.Services.CreateScope();
        var services = scope.ServiceProvider;
        _mapper = services.GetRequiredService<IMapper>();
        _validator = services.GetRequiredService<IValidator<Review>>();
    }

    [Fact]
    public async Task Valid_Review_Is_Added_To_Db()
    {
        // Arrange
        int expectedReviewsAmount = 1;
        Salon salon = new DummyData().SampleSalon;
        using ApplicationDbContext context = Helper.CreateContext();

        // Add salon to the db (needed later to attach a review to it).
        context.Salons.Add(salon);
        context.SaveChanges();

        ReviewCreateRequest validReview = new()
        {
            Title = "My favorite salon",
            Description = "I've been going to this salon for 5 years, and it is the best",
            Score = 5
        };

        ReviewRepository sut = new(context, _mapper, _validator);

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

    [Fact]
    public async Task Invalid_Review_Must_Not_Be_Added_To_Db()
    {
        // Arrange
        int expectedReviewsAmount = 0;
        Salon salon = new DummyData().SampleSalon;
        using ApplicationDbContext context = Helper.CreateContext();

        // Add salon to the db (needed later to attach a review to it).
        context.Salons.Add(salon);
        context.SaveChanges();

        // an invalid review which is missing Title, Description, and Score.
        ReviewCreateRequest invalidReview = new();

        ReviewRepository sut = new(context, _mapper, _validator);

        context.Salons.Add(salon);

        // Act
        GeneralResponse response = await sut.AddReviewAsync(salon.Id, invalidReview);
        int actualReviewsAmount = context.Reviews.Count();
        Review? review = context.Reviews.FirstOrDefault();

        // Assert
        Assert.Null(review);
        Assert.Equal(expectedReviewsAmount, actualReviewsAmount);
    }

    [Fact]
    public async Task AddReviewAsync_Returns_Error_Code_and_Message()
    {
        // Arrange
        Salon salon = new DummyData().SampleSalon;
        string expectedErrorMessageSubstring = "'Title' must not be empty.";
        using ApplicationDbContext context = Helper.CreateContext();

        // Add salon to the db (needed later to attach a review to it).
        context.Salons.Add(salon);
        context.SaveChanges();

        // an invalid review which is missing Title, Description, and Score.
        ReviewCreateRequest invalidReview = new();
        ReviewRepository sut = new(context, _mapper, _validator);

        // Act
        GeneralResponse response = await sut.AddReviewAsync(salon.Id, invalidReview);
        Review? review = context.Reviews.FirstOrDefault();

        // Assert
        Assert.Null(review);
        Assert.True(response.StatusCode < 0, "Expected StatusCode was not negative.");
        Assert.True(response.ErrorMessage?.Contains(expectedErrorMessageSubstring, StringComparison.InvariantCultureIgnoreCase));
    }
}

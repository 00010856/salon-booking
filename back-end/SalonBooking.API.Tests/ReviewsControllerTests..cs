using Moq;
using SalonBooking.API.Controllers;
using SalonBooking.API.Models.Request;
using SalonBooking.API.Models.Response;
using SalonBooking.API.Repository;

namespace SalonBooking.API.Tests;

/// <summary>
/// A high-level test class which only tests controller functionality
/// </summary>
public class ReviewsControllerTests
{
    [Fact]
    public async Task AddReview_Returns_GeneralResponse()
    {
        // Arrange
        var mockRepo = new Mock<IReviewRepository>();

        int salonId = 1;
        ReviewCreateRequest validReview = new()
        {
            Title = "My favorite salon",
            Description = "I've been going to this salon for 5 years, and it is the best",
            Score = 5
        };

        mockRepo.Setup(m => m.AddReviewAsync(salonId, validReview))
            .ReturnsAsync(new GeneralResponse() { });
        var controller = new ReviewsController(mockRepo.Object);

        // Act
        var response = await controller.AddReview(salonId, validReview);

        // Assert
        Assert.IsType<GeneralResponse>(response);
    }

    [Fact]
    public async Task Adding_Valid_Review_Returns_Positive_Status()
    {
        // Arrange
        var mockRepo = new Mock<IReviewRepository>();
        int exptected = 1;
        int salonId = 1;
        ReviewCreateRequest validReview = new()
        {
            Title = "My favorite salon",
            Description = "I've been going to this salon for 5 years, and it is the best",
            Score = 5
        };

        mockRepo.Setup(m => m.AddReviewAsync(salonId, validReview))
            .ReturnsAsync(new GeneralResponse() { StatusCode = 1 });
        var controller = new ReviewsController(mockRepo.Object);

        // Act
        var response = await controller.AddReview(salonId, validReview);

        // Assert
        Assert.IsType<GeneralResponse>(response);
        Assert.Equal(exptected, response.StatusCode);
    }

    [Fact]
    public async Task Adding_InValid_Review_Returns_Negative_Status()
    {
        // Arrange
        var mockRepo = new Mock<IReviewRepository>();
        int exptected = -1;
        int salonId = 1;
        ReviewCreateRequest validReview = new();

        mockRepo.Setup(m => m.AddReviewAsync(salonId, validReview)).Throws<Exception>();
        var controller = new ReviewsController(mockRepo.Object);

        // Act
        var response = await controller.AddReview(salonId, validReview);

        // Assert
        Assert.IsType<GeneralResponse>(response);
        Assert.Equal(exptected, response.StatusCode);
    }

    [Fact]
    public async Task AddReview_Provides_Exception_Message_When_Needed()
    {
        // Arrange
        var mockRepo = new Mock<IReviewRepository>();
        string expected = "Invalid operation exception";
        int salonId = 1;
        ReviewCreateRequest validReview = new();

        mockRepo.Setup(m => m.AddReviewAsync(salonId, validReview)).Throws(new Exception(expected));
        var controller = new ReviewsController(mockRepo.Object);

        // Act
        var response = await controller.AddReview(salonId, validReview);

        // Assert
        Assert.IsType<GeneralResponse>(response);
        Assert.NotNull(response.ErrorMessage);
        Assert.Equal(expected, response.ErrorMessage);
    }
}

using Microsoft.AspNetCore.Mvc;
using Moq;
using SalonBooking.API.Controllers;
using SalonBooking.API.Models.Entities;
using SalonBooking.API.Models.Request;
using SalonBooking.API.Models.Response;
using SalonBooking.API.Repository;

namespace SalonBooking.API.Tests;

public class SalonsControllerTests
{
    [Fact]
    public async Task GetById_Returns_Salon_When_Exists()
    {
        // Arrange
        int testSalonId = 1;
        var expectedSalon = new Salon { Id = testSalonId, Title = "Test Salon", Description = "Test Description" };
        var mockRepo = new Mock<ISalonRepository>();
        mockRepo.Setup(repo => repo.GetByIdAsync(testSalonId)).ReturnsAsync(expectedSalon);
        var controller = new SalonsController(mockRepo.Object);

        // Act
        var result = await controller.GetById(testSalonId);

        // Assert
        var okResult = Assert.IsType<OkObjectResult>(result.Result);
        var actualSalon = Assert.IsType<Salon>(okResult.Value);
        Assert.Equal(expectedSalon.Id, actualSalon.Id);
        Assert.Equal(expectedSalon.Title, actualSalon.Title);
        Assert.Equal(expectedSalon.Description, actualSalon.Description);
    }

    [Fact]
    public async Task GetById_Returns_404_When_Salon_Does_Not_Exist()
    {
        // Arrange
        int testSalonId = 1;
        var mockRepo = new Mock<ISalonRepository>();
        mockRepo.Setup(repo => repo.GetByIdAsync(testSalonId)).ReturnsAsync(null as Salon);
        var controller = new SalonsController(mockRepo.Object);

        // Act
        var result = await controller.GetById(testSalonId);

        // Assert
        Assert.IsType<NotFoundResult>(result.Result);
    }

    [Fact]
    public async Task GetAll_Returns_All_Salons()
    {
        // Arrange
        var expectedSalons = new List<SalonBriefResponse>
        {
            new SalonBriefResponse { Id = 1, Title = "Salon One", Description = "Description One" },
            new SalonBriefResponse { Id = 2, Title = "Salon Two", Description = "Description Two" }
        };
        var mockRepo = new Mock<ISalonRepository>();
        mockRepo.Setup(repo => repo.GetAllAsync()).ReturnsAsync(expectedSalons);
        var controller = new SalonsController(mockRepo.Object);

        // Act
        var result = await controller.GetAll();

        // Assert
        Assert.NotNull(result);
        Assert.Equal(expectedSalons.Count, result.Count());
        Assert.Equal(expectedSalons[0].Title, result.First().Title);
    }

    [Fact]
    public async Task Add_Returns_GeneralResponse_On_Success()
    {
        // Arrange
        var request = new SalonCreateRequest
        {
            Title = "New Salon",
            Description = "A new salon"
        };

        var expectedResponse = new GeneralResponse
        {
            StatusCode = 1,
            ErrorMessage = null
        };

        var mockRepo = new Mock<ISalonRepository>();
        mockRepo.Setup(repo => repo.AddSalonAsync(request)).ReturnsAsync(expectedResponse);
        var controller = new SalonsController(mockRepo.Object);

        // Act
        var result = await controller.Add(request);

        // Assert
        Assert.NotNull(result);
        Assert.Equal(expectedResponse.StatusCode, result.StatusCode);
        Assert.Equal(expectedResponse.ErrorMessage, result.ErrorMessage);
    }

    [Fact]
    public async Task Add_Returns_GeneralResponse_On_Exception()
    {
        // Arrange
        var request = new SalonCreateRequest
        {
            Title = "New Salon",
            Description = "A new salon"
        };

        var exceptionMessage = "An error occurred";
        var mockRepo = new Mock<ISalonRepository>();
        mockRepo.Setup(repo => repo.AddSalonAsync(request)).ThrowsAsync(new Exception(exceptionMessage));
        var controller = new SalonsController(mockRepo.Object);

        // Act
        var result = await controller.Add(request);

        // Assert
        Assert.NotNull(result);
        Assert.Equal(-1, result.StatusCode);
        Assert.Equal(exceptionMessage, result.ErrorMessage);
    }
}
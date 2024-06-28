using Microsoft.AspNetCore.Mvc;
using SalonBooking.API.Models.Request;
using SalonBooking.API.Models.Response;
using SalonBooking.API.Repository;

namespace SalonBooking.API.Controllers;

[Route("[controller]")]
[ApiController]
public class ReviewsController(IReviewRepository reviewRepository) : ControllerBase
{
    private readonly IReviewRepository _reviewRepository = reviewRepository;

    [HttpPost("{salonId:int}/add")]
    public async Task<GeneralResponse> AddReview(int salonId, [FromBody]ReviewCreateRequest request)
    {
        try
        {
            return await _reviewRepository.AddReviewAsync(salonId, request);
        }
        catch(Exception ex)
        {
            return new() { StatusCode = -1, ErrorMessage = ex.Message };
        }
    }
}

using AutoMapper;
using Microsoft.EntityFrameworkCore;
using SalonBooking.API.Data;
using SalonBooking.API.Models.Entities;
using SalonBooking.API.Models.Request;
using SalonBooking.API.Models.Response;

namespace SalonBooking.API.Repository;

public interface IReviewRepository
{
    Task<GeneralResponse> AddReviewAsync(int salonId, ReviewCreateRequest request);
}

public class ReviewRepository(ApplicationDbContext context, IMapper mapper) : IReviewRepository
{
    private readonly ApplicationDbContext _context = context;
    private readonly IMapper _mapper = mapper;

    public async Task<GeneralResponse> AddReviewAsync(int salonId, ReviewCreateRequest request)
    {
        // find salon first
        Salon? salon = await _context.Salons.FirstOrDefaultAsync(s => s.Id == salonId);
        if (salon is null)
        {
            // if not found, let the caller know
            return new() { Status = -1, ErrorMessage = "Could not find the specified salon id" };
        }
        Review reviewToAdd = _mapper.Map<Review>(request);
        reviewToAdd.CreatedAt = DateTime.UtcNow;
        salon.Reviews.Add(reviewToAdd);
        int resultCount = await _context.SaveChangesAsync();
        return new() 
        { 
            Status = resultCount,
            ErrorMessage = resultCount > 0 ? null : "Something went wrong, could not add a review"
        };
    }
}

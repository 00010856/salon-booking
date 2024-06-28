using AutoMapper;
using FluentValidation;
using FluentValidation.Results;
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

public class ReviewRepository(ApplicationDbContext context, IMapper mapper, IValidator<Review> validator) : IReviewRepository
{
    private readonly ApplicationDbContext _context = context;
    private readonly IMapper _mapper = mapper;
    private readonly IValidator<Review> _validator = validator;

    public async Task<GeneralResponse> AddReviewAsync(int salonId, ReviewCreateRequest request)
    {
        // find salon first
        Salon? salon = await FindSalonByIdAsync(salonId);
        if (salon is null)
        {
            return new() { StatusCode = -1, ErrorMessage = "Could not find the specified salon id" };
        }
        Review reviewToAdd = _mapper.Map<Review>(request);
        GeneralResponse? validationResponse = await ValidateReviewAsync(reviewToAdd);
        if (validationResponse is not null)
        {
            return validationResponse;
        }
        return await AddReviewToSalonAsync(salon, reviewToAdd);
    }

    private async Task<Salon?> FindSalonByIdAsync(int salonId) =>
        await _context.Salons.FirstOrDefaultAsync(s => s.Id == salonId);

    private async Task<GeneralResponse?> ValidateReviewAsync(Review review)
    {
        ValidationResult vr = await _validator.ValidateAsync(review);
        if (!vr.IsValid)
        {
            return new()
            {
                StatusCode = -1,
                ErrorMessage = string.Join('\n', vr.Errors.Select(err => err.ErrorMessage))
            };
        }
        return null;
    }

    private async Task<GeneralResponse> AddReviewToSalonAsync(Salon salon, Review review)
    {
        review.CreatedAt = DateTime.UtcNow;
        salon.Reviews.Add(review);
        int resultCount = await _context.SaveChangesAsync();
        return new()
        {
            StatusCode = resultCount,
            ErrorMessage = resultCount > 0 ? null : "Something went wrong, could not add a review"
        };
    }
}

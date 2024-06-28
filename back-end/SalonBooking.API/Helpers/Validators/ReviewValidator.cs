using FluentValidation;
using SalonBooking.API.Models.Entities;

namespace SalonBooking.API.Helpers.Validators;

public class ReviewValidator : AbstractValidator<Review>
{
    public ReviewValidator()
    {
        RuleFor(r => r.Title).NotEmpty().MaximumLength(50);
        RuleFor(r => r.Description).NotEmpty();
        RuleFor(r => r.Score).NotEmpty().InclusiveBetween(1, 5);
    }
}

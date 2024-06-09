using System.ComponentModel.DataAnnotations;

namespace SalonBooking.API.Models.Request;

public class ReviewCreateRequest
{
    [Required]
    public string Title { get; set; } = string.Empty;

    [Required]
    public string Description { get; set; } = string.Empty;

    // Score from 1 to 5
    [Range(1, 5)]
    public byte Score { get; set; }
}

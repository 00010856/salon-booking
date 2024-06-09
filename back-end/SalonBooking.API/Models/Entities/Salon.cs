using System.ComponentModel.DataAnnotations;

namespace SalonBooking.API.Models.Entities;

public class Salon : BaseEntity
{
    public int Id { get; set; }

    [Required]
    public string Title { get; set; } = string.Empty;

    public string? Description { get; set; }

    public List<Review> Reviews { get; set; } = new();
}

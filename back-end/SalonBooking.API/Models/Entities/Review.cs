using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace SalonBooking.API.Models.Entities;

public class Review : BaseEntity
{
    public long Id { get; set; }

    [Required]
    public string Title { get; set; } = string.Empty;

    [Required]
    public string Description { get; set; } = string.Empty;

    // Score from 1 to 5
    [Range(1, 5)]
    public byte Score { get; set; }

    [JsonIgnore]
    public Salon Salon { get; set; }

    [Required]
    public int SalonId { get; set; }
}

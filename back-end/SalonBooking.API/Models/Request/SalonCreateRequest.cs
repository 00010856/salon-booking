using System.ComponentModel.DataAnnotations;

namespace SalonBooking.API.Models.Request;

public class SalonCreateRequest
{
    [Required]
    public string Title { get; set; } = string.Empty;

    [Required]
    public string Description {  get; set; } = string.Empty;
}

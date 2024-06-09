using System.ComponentModel.DataAnnotations;

namespace SalonBooking.API.Models.Request;

public class SalonCreateRequest
{
    [Required]
    public string Title { get; set; }

    [Required]
    public string Description {  get; set; }
}

namespace SalonBooking.API.Models.Response;

public class SalonBriefResponse
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }
}

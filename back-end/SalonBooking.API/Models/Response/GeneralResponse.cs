namespace SalonBooking.API.Models.Response;

public class GeneralResponse
{
    /// <summary>
    /// Explains the operations result. Negative values mean failure, positive values mean success
    /// </summary>
    public int StatusCode { get; set; }
    public string? ErrorMessage { get; set; }
}

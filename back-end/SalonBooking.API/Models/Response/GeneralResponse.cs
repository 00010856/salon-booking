namespace SalonBooking.API.Models.Response;

public class GeneralResponse
{
    /// <summary>
    /// Explains the operations result. Negative values mean failure, positive values mean success
    /// </summary>
    public int Status { get; set; }
    public string? ErrorMessage { get; set; }
}

using Microsoft.AspNetCore.Mvc;
using SalonBooking.API.Models.Entities;
using SalonBooking.API.Models.Request;
using SalonBooking.API.Models.Response;
using SalonBooking.API.Repository;

namespace SalonBooking.API.Controllers;

[Route("[controller]")]
[ApiController]
public class SalonsController(ISalonRepository salonRepository) : ControllerBase
{
    private readonly ISalonRepository _salonRepository = salonRepository;

    [HttpGet]
    public async Task<IEnumerable<SalonBriefResponse>> GetAll()
    {
        return await _salonRepository.GetAllAsync();
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<Salon>> GetById(int id)
    {
        Salon? salon = await _salonRepository.GetByIdAsync(id);
        return salon is not null ? Ok(salon) : NotFound();
    }

    [HttpPost("add")]
    public async Task<GeneralResponse> Add([FromBody] SalonCreateRequest request)
    {
        try
        {
            return await _salonRepository.AddSalonAsync(request);
        }
        catch (Exception ex)
        {
            return new() { StatusCode = -1, ErrorMessage = ex.Message };
        }
    }
}

using AutoMapper;
using Microsoft.EntityFrameworkCore;
using SalonBooking.API.Data;
using SalonBooking.API.Models.Entities;
using SalonBooking.API.Models.Request;
using SalonBooking.API.Models.Response;

namespace SalonBooking.API.Repository;

public interface ISalonRepository
{
    Task<IEnumerable<SalonBriefResponse>> GetAllAsync();
    Task<Salon?> GetByIdAsync(int id);
    Task<GeneralResponse> AddSalonAsync(SalonCreateRequest request);
}

public class SalonRepository(ApplicationDbContext context, IMapper mapper) : ISalonRepository
{
    private readonly ApplicationDbContext _context = context;
    private readonly IMapper _mapper = mapper;

    public async Task<GeneralResponse> AddSalonAsync(SalonCreateRequest request)
    {
        Salon salon = _mapper.Map<Salon>(request);
        salon.CreatedAt = DateTime.UtcNow;
        await _context.Salons.AddAsync(salon);
        int resultCount = await _context.SaveChangesAsync();
        return new()
        {
            StatusCode = resultCount,
            ErrorMessage = resultCount > 0 ? null : "Something went wrong, could not add a review"
        };
    }

    public async Task<IEnumerable<SalonBriefResponse>> GetAllAsync()
    {
        return await _context.Salons.Select(s => _mapper.Map<SalonBriefResponse>(s)).ToListAsync(); 
    }

    public async Task<Salon?> GetByIdAsync(int id)
    {
        return await _context.Salons.
            Include(s => s.Reviews)
            .FirstOrDefaultAsync(salon => salon.Id == id);
    }
}

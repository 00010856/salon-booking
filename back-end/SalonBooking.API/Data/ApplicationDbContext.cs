using Microsoft.EntityFrameworkCore;
using SalonBooking.API.Models.Entities;

namespace SalonBooking.API.Data;

public class ApplicationDbContext : DbContext
{
    public DbSet<Salon> Salons { get; set; }
    public DbSet<Review> Reviews { get; set; }

    public ApplicationDbContext(DbContextOptions options): base(options)
    {
        
    }
}

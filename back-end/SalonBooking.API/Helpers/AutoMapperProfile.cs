using AutoMapper;
using SalonBooking.API.Models.Entities;
using SalonBooking.API.Models.Request;
using SalonBooking.API.Models.Response;

namespace SalonBooking.API.Helpers;

public class AutoMapperProfile : Profile
{
    public AutoMapperProfile()
    {
        CreateMap<SalonCreateRequest, Salon>();
        CreateMap<Salon, SalonBriefResponse>();
        CreateMap<ReviewCreateRequest, Review>();
    }
}

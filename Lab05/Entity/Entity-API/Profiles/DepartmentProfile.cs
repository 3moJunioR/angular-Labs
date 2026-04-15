using AutoMapper;
using Entity.Entites;
using Entity_API.DTOs.Department;

namespace Entity_API.Profiles
{
    public class DepartmentProfile : Profile
    {
        public DepartmentProfile()
        {
            CreateMap<Department, GetAllDepartmentsDTO>();
            CreateMap<AddDepartmentDTO, Department>();
            CreateMap<UpdateDepartmentDTO, Department>();
        }
    }
}

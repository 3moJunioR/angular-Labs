using AutoMapper;
using Entity.Entites;
using Entity_API.DTOs.Student;

namespace Entity_API.Profiles
{
    public class StudentProfile : Profile
    {
        public StudentProfile()
        {
            CreateMap<Student, GetAllStudentsDTO>()
                .ForMember(dest => dest.FullName, opt => opt.MapFrom(src => src.Name))
                .ForMember(dest => dest.DepartmentName, opt => opt.MapFrom(src => src.Department.Name));

            CreateMap<AddStudentDTO, Student>();
            CreateMap<UpdateStudentDTO, Student>();
        }
    }
}

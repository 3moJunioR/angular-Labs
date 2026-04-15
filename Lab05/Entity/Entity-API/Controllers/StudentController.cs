using AutoMapper;
using Entity.Entites;
using Entity_API.DTOs.Student;
using Microsoft.AspNetCore.Mvc;

namespace Entity_API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class StudentController(Entity_API.UnitOfWork.UnitOfWork uof, IMapper mapper)
        : ControllerBase
    {
        [HttpGet]
        [Route("GetAllStudents")]
        public async Task<IActionResult> GetAllStudents()
        {
            var students = await uof.StudentRepository.GetAllAsync();

            return Ok(mapper.Map<List<GetAllStudentsDTO>>(students));
        }

        [HttpGet]
        [Route("GetStudentById/{id}")]
        public async Task<IActionResult> GetStudentById(int id)
        {
            var student = await uof.StudentRepository.GetByIdAsync(id);
            if (student is null)
                return NotFound($"No Student with id {id} was found");

            return Ok(mapper.Map<GetAllStudentsDTO>(student));
        }

        [HttpPost]
        [Route("AddStudent")]
        public async Task<IActionResult> AddStudent([FromBody] AddStudentDTO studentDTO)
        {
            var checkDept = await uof.DepartmentRepository.GetByIdAsync(studentDTO.DepartmentId);
            if (checkDept is null)
                return NotFound($"No Department with id {studentDTO.DepartmentId} was found");

            if (!ModelState.IsValid)
                return BadRequest("INVALID Format");

            var student = mapper.Map<Student>(studentDTO);
            await uof.StudentRepository.AddAsync(student);
            uof.SaveChanges();

            return Ok(mapper.Map<GetAllStudentsDTO>(student));
        }

        [HttpPut]
        [Route("UpdateStudent/{id}")]
        public async Task<IActionResult> UpdateStudent(int id, [FromBody] UpdateStudentDTO studentDTO)
        {
            var student = await uof.StudentRepository.GetByIdAsync(studentDTO.Id);
            if (student is null)
                return NotFound($"No Student with id {studentDTO.Id} was found");

            var checkDept = await uof.DepartmentRepository.GetByIdAsync(studentDTO.DepartmentId);
            if (checkDept is null)
                return NotFound($"No Department with id {studentDTO.DepartmentId} was found");

            if (!ModelState.IsValid || id != studentDTO.Id)
                return BadRequest("INVALID Format");

            mapper.Map(studentDTO, student);
            await uof.StudentRepository.UpdateAsync(student);
            uof.SaveChanges();

            return Ok(mapper.Map<GetAllStudentsDTO>(student));
        }

        [HttpDelete]
        [Route("DeleteStudent/{id}")]
        public async Task<IActionResult> DeleteStudent(int id)
        {
            var student = await uof.StudentRepository.GetByIdAsync(id);
            if (student is null)
                return NotFound($"No Student with id {id} was found");

            uof.StudentRepository.DeleteAsync(id);
            uof.SaveChanges();

            return Ok($"Student with id {id} has been deleted successfully");
        }

        [HttpGet]
        [Route("GetStudentsByDepartmentAndCourseId")]
        public async Task<IActionResult> GetStudentsByDepartmentAndCourseId(int departmentId, int courseId)
        {
            var students = await uof.StudentRepository.GetAllAsync();
            var studentsResult = students.Where(s => s.DepartmentId == departmentId &&
            s.StudentCourses.Any(sc => sc.CourseId == courseId)).ToList();

            if (studentsResult is null || studentsResult.Count == 0)
                return NotFound($"No Students were found for Department id {departmentId} and Course id {courseId}");

            return Ok(mapper.Map<List<GetAllStudentsDTO>>(studentsResult));
        }
    }
}

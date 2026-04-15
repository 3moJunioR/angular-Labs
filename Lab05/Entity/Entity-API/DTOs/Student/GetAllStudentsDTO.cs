namespace Entity_API.DTOs.Student
{
    public class GetAllStudentsDTO
    {
        public int Id { get; set; }
        public string FullName { get; set; } = string.Empty;
        public string Address { get; set; } = string.Empty;
        public int Age { get; set; }
        public string DepartmentName { get; set; } = string.Empty;
    }
}

using System.ComponentModel.DataAnnotations;

namespace Entity_API.DTOs.Department
{
    public class AddDepartmentDTO
    {
        [Required]
        public string Name { get; set; } = string.Empty;

        [Required]
        public string Location { get; set; } = string.Empty;
    }
}

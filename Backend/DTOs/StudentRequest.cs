using System.ComponentModel.DataAnnotations;

namespace StudentManagementBackend.DTOs;

public class StudentRequest
{
    [Required]
    [StringLength(100)]
    public string Name { get; set; } = string.Empty;

    [Required]
    [EmailAddress]
    public string Email { get; set; } = string.Empty;

    [Required]
    [StringLength(100)]
    public string Course { get; set; } = string.Empty;

    [Range(1, 120)]
    public int Age { get; set; }
}

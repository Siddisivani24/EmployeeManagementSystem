using System.ComponentModel.DataAnnotations;

namespace EmployeeManagement.Api.DTOs;

public class SaveEmployeeDto
{
    [Required, StringLength(60, MinimumLength = 2)]
    public string FirstName { get; set; } = string.Empty;

    [Required, StringLength(60, MinimumLength = 1)]
    public string LastName { get; set; } = string.Empty;

    [Required, EmailAddress, StringLength(150)]
    public string Email { get; set; } = string.Empty;

    [Phone, StringLength(20)]
    public string? Phone { get; set; }

    [Required, StringLength(80)]
    public string JobTitle { get; set; } = string.Empty;

    [Range(0, 100000000)]
    public decimal Salary { get; set; }

    public DateTime DateOfJoining { get; set; }

    [Range(1, int.MaxValue)]
    public int DepartmentId { get; set; }
}

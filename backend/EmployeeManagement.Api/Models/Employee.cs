using System.ComponentModel.DataAnnotations;

namespace EmployeeManagement.Api.Models;

public class Employee
{
    public int Id { get; set; }

    [Required, StringLength(60)]
    public string FirstName { get; set; } = string.Empty;

    [Required, StringLength(60)]
    public string LastName { get; set; } = string.Empty;

    [Required, EmailAddress, StringLength(150)]
    public string Email { get; set; } = string.Empty;

    [StringLength(20)]
    public string? Phone { get; set; }

    [Required, StringLength(80)]
    public string JobTitle { get; set; } = string.Empty;

    [Range(0, 100000000)]
    public decimal Salary { get; set; }

    public DateTime DateOfJoining { get; set; } = DateTime.UtcNow.Date;

    public int DepartmentId { get; set; }
    public Department? Department { get; set; }
}

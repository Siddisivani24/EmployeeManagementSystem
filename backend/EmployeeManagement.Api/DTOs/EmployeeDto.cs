namespace EmployeeManagement.Api.DTOs;

public record EmployeeDto(
    int Id,
    string FirstName,
    string LastName,
    string Email,
    string? Phone,
    string JobTitle,
    decimal Salary,
    DateTime DateOfJoining,
    int DepartmentId,
    string DepartmentName);

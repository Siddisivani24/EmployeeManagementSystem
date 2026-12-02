using EmployeeManagement.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace EmployeeManagement.Api.Data;

public static class DbSeeder
{
    public static async Task SeedAsync(AppDbContext db)
    {
        if (!await db.Departments.AnyAsync())
        {
            db.Departments.AddRange(
                new Department { Name = "Engineering" },
                new Department { Name = "Human Resources" },
                new Department { Name = "Finance" },
                new Department { Name = "Sales" },
                new Department { Name = "Support" });
            await db.SaveChangesAsync();
        }

        if (!await db.Employees.AnyAsync())
        {
            var engineering = await db.Departments.FirstAsync(d => d.Name == "Engineering");
            db.Employees.AddRange(
                new Employee
                {
                    FirstName = "Aarav", LastName = "Sharma",
                    Email = "aarav.sharma@example.com", Phone = "9876543210",
                    JobTitle = "Software Engineer", Salary = 650000,
                    DateOfJoining = new DateTime(2024, 6, 10), DepartmentId = engineering.Id
                },
                new Employee
                {
                    FirstName = "Priya", LastName = "Reddy",
                    Email = "priya.reddy@example.com", Phone = "9876543211",
                    JobTitle = "Frontend Developer", Salary = 580000,
                    DateOfJoining = new DateTime(2025, 1, 15), DepartmentId = engineering.Id
                });
            await db.SaveChangesAsync();
        }
    }
}

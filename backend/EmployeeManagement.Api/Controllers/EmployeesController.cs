using EmployeeManagement.Api.Data;
using EmployeeManagement.Api.DTOs;
using EmployeeManagement.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace EmployeeManagement.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class EmployeesController(AppDbContext db) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IEnumerable<EmployeeDto>>> GetAll([FromQuery] string? search)
    {
        var query = db.Employees.Include(e => e.Department).AsQueryable();

        if (!string.IsNullOrWhiteSpace(search))
        {
            var term = search.Trim();
            query = query.Where(e =>
                e.FirstName.Contains(term) ||
                e.LastName.Contains(term) ||
                e.Email.Contains(term) ||
                e.JobTitle.Contains(term) ||
                e.Department!.Name.Contains(term));
        }

        var employees = await query
            .OrderBy(e => e.FirstName)
            .Select(e => ToDto(e))
            .ToListAsync();

        return Ok(employees);
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<EmployeeDto>> GetById(int id)
    {
        var employee = await db.Employees.Include(e => e.Department)
            .FirstOrDefaultAsync(e => e.Id == id);

        return employee is null ? NotFound() : Ok(ToDto(employee));
    }

    [HttpPost]
    public async Task<ActionResult<EmployeeDto>> Create(SaveEmployeeDto dto)
    {
        if (!await db.Departments.AnyAsync(d => d.Id == dto.DepartmentId))
            return BadRequest(new { message = "Please select a valid department." });

        if (await db.Employees.AnyAsync(e => e.Email == dto.Email))
            return Conflict(new { message = "An employee with this email already exists." });

        var employee = new Employee();
        CopyToEntity(dto, employee);
        db.Employees.Add(employee);
        await db.SaveChangesAsync();

        await db.Entry(employee).Reference(e => e.Department).LoadAsync();
        return CreatedAtAction(nameof(GetById), new { id = employee.Id }, ToDto(employee));
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, SaveEmployeeDto dto)
    {
        var employee = await db.Employees.FirstOrDefaultAsync(e => e.Id == id);
        if (employee is null) return NotFound();

        if (!await db.Departments.AnyAsync(d => d.Id == dto.DepartmentId))
            return BadRequest(new { message = "Please select a valid department." });

        if (await db.Employees.AnyAsync(e => e.Id != id && e.Email == dto.Email))
            return Conflict(new { message = "Another employee already uses this email." });

        CopyToEntity(dto, employee);
        await db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var employee = await db.Employees.FindAsync(id);
        if (employee is null) return NotFound();

        db.Employees.Remove(employee);
        await db.SaveChangesAsync();
        return NoContent();
    }

    private static EmployeeDto ToDto(Employee e) => new(
        e.Id, e.FirstName, e.LastName, e.Email, e.Phone, e.JobTitle,
        e.Salary, e.DateOfJoining, e.DepartmentId, e.Department?.Name ?? "");

    private static void CopyToEntity(SaveEmployeeDto dto, Employee employee)
    {
        employee.FirstName = dto.FirstName.Trim();
        employee.LastName = dto.LastName.Trim();
        employee.Email = dto.Email.Trim().ToLowerInvariant();
        employee.Phone = dto.Phone?.Trim();
        employee.JobTitle = dto.JobTitle.Trim();
        employee.Salary = dto.Salary;
        employee.DateOfJoining = dto.DateOfJoining.Date;
        employee.DepartmentId = dto.DepartmentId;
    }
}

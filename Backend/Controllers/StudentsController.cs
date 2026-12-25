using Microsoft.AspNetCore.Mvc;
using StudentManagementBackend.DTOs;
using StudentManagementBackend.Services;

namespace StudentManagementBackend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class StudentsController : ControllerBase
{
    private readonly IStudentService _service;

    public StudentsController(IStudentService service)
    {
        _service = service;
    }

    // GET: api/students
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var students = await _service.GetAllAsync();
        return Ok(students);
    }

    // GET: api/students/1
    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById(int id)
    {
        var student = await _service.GetByIdAsync(id);

        if (student is null)
            return NotFound(new { message = "Student not found." });

        return Ok(student);
    }

    // POST: api/students
    [HttpPost]
    public async Task<IActionResult> Add(StudentRequest request)
    {
        var student = await _service.AddAsync(request);

        return CreatedAtAction(
            nameof(GetById),
            new { id = student.Id },
            student);
    }

    // PUT: api/students/1
    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, StudentRequest request)
    {
        var student = await _service.UpdateAsync(id, request);

        if (student is null)
            return NotFound(new { message = "Student not found." });

        return Ok(student);
    }

    // DELETE: api/students/1
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var deleted = await _service.DeleteAsync(id);

        if (!deleted)
            return NotFound(new { message = "Student not found." });

        return NoContent();
    }
}

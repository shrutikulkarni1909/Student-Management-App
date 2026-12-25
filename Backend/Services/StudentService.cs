using StudentManagementBackend.DTOs;
using StudentManagementBackend.Models;
using StudentManagementBackend.Repositories;

namespace StudentManagementBackend.Services;

public class StudentService : IStudentService
{
    private readonly IStudentRepository _repository;

    public StudentService(IStudentRepository repository)
    {
        _repository = repository;
    }

    public Task<List<Student>> GetAllAsync()
    {
        return _repository.GetAllAsync();
    }

    public Task<Student?> GetByIdAsync(int id)
    {
        return _repository.GetByIdAsync(id);
    }

    public async Task<Student> AddAsync(StudentRequest request)
    {
        var students = await _repository.GetAllAsync();

        var newStudent = new Student
        {
            Id = students.Count == 0 ? 1 : students.Max(student => student.Id) + 1,
            Name = request.Name,
            Email = request.Email,
            Course = request.Course,
            Age = request.Age
        };

        await _repository.AddAsync(newStudent);
        return newStudent;
    }

    public async Task<Student?> UpdateAsync(int id, StudentRequest request)
    {
        var existingStudent = await _repository.GetByIdAsync(id);

        if (existingStudent is null)
            return null;

        existingStudent.Name = request.Name;
        existingStudent.Email = request.Email;
        existingStudent.Course = request.Course;
        existingStudent.Age = request.Age;

        await _repository.UpdateAsync(existingStudent);
        return existingStudent;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var existingStudent = await _repository.GetByIdAsync(id);

        if (existingStudent is null)
            return false;

        await _repository.DeleteAsync(id);
        return true;
    }
}

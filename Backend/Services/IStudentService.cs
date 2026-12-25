using StudentManagementBackend.DTOs;
using StudentManagementBackend.Models;

namespace StudentManagementBackend.Services;

public interface IStudentService
{
    Task<List<Student>> GetAllAsync();
    Task<Student?> GetByIdAsync(int id);
    Task<Student> AddAsync(StudentRequest request);
    Task<Student?> UpdateAsync(int id, StudentRequest request);
    Task<bool> DeleteAsync(int id);
}

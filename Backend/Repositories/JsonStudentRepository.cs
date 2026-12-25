
using System.Text.Json;
using StudentManagementBackend.Models;

namespace StudentManagementBackend.Repositories;

public class JsonStudentRepository : IStudentRepository
{
    private readonly string _filePath;

    private readonly JsonSerializerOptions _jsonOptions = new()
    {
        PropertyNameCaseInsensitive = true,
        WriteIndented = true
    };

    public JsonStudentRepository(IWebHostEnvironment environment)
    {
        var dataFolder = Path.Combine(environment.ContentRootPath, "Data");
        Directory.CreateDirectory(dataFolder);

        _filePath = Path.Combine(dataFolder, "students.json");

        if (!File.Exists(_filePath))
        {
            File.WriteAllText(_filePath, "[]");
        }
    }

    public async Task<List<Student>> GetAllAsync()
    {
        var json = await File.ReadAllTextAsync(_filePath);

        if (string.IsNullOrWhiteSpace(json))
            return new List<Student>();

        return JsonSerializer.Deserialize<List<Student>>(json, _jsonOptions)
               ?? new List<Student>();
    }

    public async Task<Student?> GetByIdAsync(int id)
    {
        var students = await GetAllAsync();

        return students.FirstOrDefault(student => student.Id == id);
    }

    public async Task AddAsync(Student student)
    {
        var students = await GetAllAsync();

        students.Add(student);

        await WriteFileAsync(students);
    }

    public async Task UpdateAsync(Student updatedStudent)
    {
        var students = await GetAllAsync();

        var index = students.FindIndex(
            student => student.Id == updatedStudent.Id
        );

        if (index >= 0)
        {
            students[index] = updatedStudent;

            await WriteFileAsync(students);
        }
    }

    public async Task DeleteAsync(int id)
    {
        var students = await GetAllAsync();

        students.RemoveAll(student => student.Id == id);

        await WriteFileAsync(students);
    }

    private async Task WriteFileAsync(List<Student> students)
    {
        var json = JsonSerializer.Serialize(students, _jsonOptions);

        await File.WriteAllTextAsync(_filePath, json);
    }
}

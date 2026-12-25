using StudentManagementBackend.Repositories;
using StudentManagementBackend.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

builder.Services.AddCors(options =>
{
    options.AddPolicy("ReactFrontend", policy =>
    {
        policy.WithOrigins(
        "http://localhost:5173",
        "https://student-management-app-ashen-eight.vercel.app"
    )
    .AllowAnyHeader()
    .AllowAnyMethod();
    });
});

builder.Services.AddScoped<IStudentRepository, JsonStudentRepository>();
builder.Services.AddScoped<IStudentService, StudentService>();

var app = builder.Build();

app.UseCors("ReactFrontend");
app.MapControllers();

app.Run();

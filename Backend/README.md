# Student Management Backend

ASP.NET Core Web API using a JSON file for storage (no SQL Server).

## Requirements
- .NET 10 SDK
- Your React/Vite frontend running at http://localhost:5173

## Run the API

Open a terminal in this folder and run:

```bash
dotnet restore
dotnet run --urls http://localhost:5067
```

The API base URL will be:

`http://localhost:5067/api/students`

The `Data/students.json` file stores the student records. The API also creates this file if it does not exist.

## API endpoints

| Method | URL | Purpose |
|---|---|---|
| GET | /api/students | Get all students |
| GET | /api/students/1 | Get one student |
| POST | /api/students | Add a student |
| PUT | /api/students/1 | Update a student |
| DELETE | /api/students/1 | Delete a student |

## POST / PUT request body

```json
{
  "name": "Asha Kulkarni",
  "email": "asha@gmail.com",
  "course": "Information Technology",
  "age": 22
}
```

The API assigns the ID when adding a student. Do not send an ID in the POST or PUT body.

## React CORS setting

CORS is configured for `http://localhost:5173` in `Program.cs`. If Vite uses a different port, update the allowed origin.

## Important note

This JSON-file repository is intended for learning and small local demos. It is not a replacement for a database in a multi-user production application. The file must be writable by the API process.

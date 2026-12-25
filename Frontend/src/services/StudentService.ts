
import type { Student } from "../models/Student";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/students";
class StudentService {

    // Get all students
    getStudents(): Promise<Student[]> {
        return fetch(API_URL)
            .then(response => {
                if (!response.ok) {
                    throw new Error("Failed to fetch students");
                }
                return response.json();
            });
    }

    // Add student
    addStudent(student: Omit<Student, "id">): Promise<Student> {
        return fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(student)
        }).then(response => {
            if (!response.ok) {
                throw new Error("Failed to add student");
            }
            return response.json();
        });
    }

    // Update student
    updateStudent(id: number, student: Omit<Student, "id">): Promise<Student> {
        return fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(student)
        }).then(response => {
            if (!response.ok) {
                throw new Error("Failed to update student");
            }
            return response.json();
        });
    }

    // Delete student
    deleteStudent(id: number): Promise<void> {
        return fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        }).then(response => {
            if (!response.ok) {
                throw new Error("Failed to delete student");
            }
        });
    }
}

export default new StudentService();

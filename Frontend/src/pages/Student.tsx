
import { useEffect, useState } from "react";
import StudentList from "../components/StudentList";
import AddStudent from "../components/AddStudent";
import EditStudent from "../components/EditStudent";
import type { Student } from "../models/Student";
import StudentService from "../services/StudentService";

function Students() {

    const [students, setStudents] = useState<Student[]>([]);
    const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

    // GET: Fetch students from backend
    useEffect(() => {
        StudentService.getStudents()
            .then(data => {
                setStudents(data);
            })
            .catch(error => {
                console.error("Error fetching students:", error);
            });
    }, []);

    // POST: Add student
    const addStudent = async (student: Omit<Student, "id">) => {
        const addedStudent = await StudentService.addStudent(student);

        setStudents(previousStudents => [
            ...previousStudents,
            addedStudent
        ]);
    };

    // DELETE: Delete student
    const deleteStudent = async (id: number) => {
        try {
            await StudentService.deleteStudent(id);

            setStudents(previousStudents =>
                previousStudents.filter(student => student.id !== id)
            );
        }
        catch (error) {
            console.error("Error deleting student:", error);
            alert("Failed to delete student");
        }
    };

    // Select student for editing
    const editStudent = (student: Student) => {
        setSelectedStudent(student);
    };

    // PUT: Update student
    const updateStudent = async (updatedStudent: Student) => {
        try {
            const { id, ...studentData } = updatedStudent;

            const result = await StudentService.updateStudent(id, studentData);

            setStudents(previousStudents =>
                previousStudents.map(student =>
                    student.id === id ? result : student
                )
            );

            setSelectedStudent(null);
        }
        catch (error) {
            console.error("Error updating student:", error);
            alert("Failed to update student");
        }
    };

    return (
        <div className="students-page">

            <AddStudent onAddStudent={addStudent} />

            <hr />

            {selectedStudent && (
                <EditStudent
                    student={selectedStudent}
                    onUpdateStudent={updateStudent}
                    onCancel={() => setSelectedStudent(null)}
                />
            )}

            <StudentList
                students={students}
                onDeleteStudent={deleteStudent}
                onEditStudent={editStudent}
            />

        </div>
    );
}

export default Students;

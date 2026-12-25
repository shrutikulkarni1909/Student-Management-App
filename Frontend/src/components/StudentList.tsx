import type { Student } from "../models/Student";

interface StudentListProps {
    students: Student[];
    onDeleteStudent: (id: number) => void;
    onEditStudent: (student: Student) => void;
}

function StudentList({ students, onDeleteStudent, onEditStudent }: StudentListProps) {

    return (
        <div className="list-card">
            <h2>Student List</h2>

            {students.map((student) => (
                <div key={student.id}>
                    <h3>{student.name}</h3>
                    <p>Email: {student.email}</p>
                    <p>Course: {student.course}</p>
                    <p>Age: {student.age}</p>

                    <button onClick={() => onEditStudent(student)}>
                        Edit
                    </button>
                    
                    <button onClick={() => onDeleteStudent(student.id)}>
                        Delete
                    </button>

                    <hr />
                </div>
            ))}
        </div>
    );
}

export default StudentList;
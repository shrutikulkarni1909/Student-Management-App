import { useState } from "react";
import type { Student } from "../models/Student";

interface EditStudentProps {
    student: Student;
    onUpdateStudent: (student: Student) => void;
    onCancel: () => void;
}

function EditStudent({ student, onUpdateStudent, onCancel }: EditStudentProps) {

    const [name, setName] = useState(student.name);
    const [email, setEmail] = useState(student.email);
    const [course, setCourse] = useState(student.course);
    const [age, setAge] = useState(student.age);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const updatedStudent: Student = {
            id: student.id,
            name,
            email,
            course,
            age
        };

        onUpdateStudent(updatedStudent);
    };

    return (
        <div>
            <h2>Edit Student</h2>

            <form onSubmit={handleSubmit}>
                <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <br /><br />

                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <br /><br />

                <input
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    required
                />

                <br /><br />

                <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(Number(e.target.value))}
                    required
                />

                <br /><br />

                <button type="submit">Update Student</button>

                <button type="button" onClick={onCancel}>
                    Cancel
                </button>
            </form>
        </div>
    );
}

export default EditStudent;
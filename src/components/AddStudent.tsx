
import { useState } from "react";
import type { Student } from "../models/Student";

interface AddStudentProps {
    onAddStudent: (student: Omit<Student, "id">) => Promise<void>;
}

function AddStudent({ onAddStudent }: AddStudentProps) {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [course, setCourse] = useState("");
    const [age, setAge] = useState<number>(0);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const newStudent = {
            name,
            email,
            course,
            age
        };

        try {
            await onAddStudent(newStudent);

            setName("");
            setEmail("");
            setCourse("");
            setAge(0);

            alert("Student added successfully!");
        }
        catch (error) {
            alert("Failed to add student");
            console.error(error);
        }
    };

    return (
        <div className="form-card">
            <h2>Add Student</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Enter Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Enter Course"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    required
                />

                <input
                    type="number"
                    placeholder="Enter Age"
                    value={age || ""}
                    onChange={(e) => setAge(Number(e.target.value))}
                    min="1"
                    max="100"
                    required
                />

                <button type="submit">Add Student</button>
            </form>
        </div>
    );
}

export default AddStudent;

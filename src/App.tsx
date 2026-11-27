
import { useState } from "react";
import CourseList from "./CourseList";
import { calculateGPA, points } from "./gpa";
import type { Course } from "./gpa";

function App() {
    const [courses, setCourses] = useState<Course[]>([]);
    const [name, setName] = useState("");
    const [grade, setGrade] = useState("A");
    const [credits, setCredits] = useState("");

    function addCourse() {
        if (name.trim() === "" || credits === "" ||
            !Number.isFinite(Number(credits)) ||
            Number(credits) <= 0) {
            return;
        }

        setCourses([...courses, {
            name: name,
            grade: grade,
            credits: Number(credits)
        }]);

        setName("");
        setCredits("");
    }

    function removeCourse(index: number) {
        setCourses(courses.filter((_, i) => i !== index));
    }

    return (
        <div>
            <h1>Better Grade Calculator</h1>

            <CourseList
                courses={courses}
                removeCourse={removeCourse}
            />

            <h2>Add Course</h2>

            <input
                placeholder="Course Name"
                value={name}
                onChange={e => setName(e.target.value)}
            />

            <select
                value={grade}
                onChange={e => setGrade(e.target.value)}
            >
                {Object.keys(points).map(g => (
                    <option key={g}>{g}</option>
                ))}
            </select>

            <input
                type="number"
                placeholder="Credits"
                value={credits}
                onChange={e => setCredits(e.target.value)}
            />

            <button onClick={addCourse}>
                Add Course
            </button>

            <h2>
                Semester GPA: {calculateGPA(courses).toFixed(2)}
            </h2>
        </div>
    );
}

export default App;

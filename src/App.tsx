
import { useState, useEffect } from "react";
import CourseList from "./components/CourseList";
import { calculateGPA, points } from "./utils/gpa";
import type { Course } from "./utils/gpa";

function App() {
    const [courses, setCourses] = useState<Course[]>(() => {
        let saved = localStorage.getItem("courses");

        if (saved !== null) {
            try {
                let data = JSON.parse(saved);

                if (Array.isArray(data)) {
                    return data;
                }
            } catch {
                console.log("Could not load courses");
            }
        }

        return [];
    });

    const [semesters, setSemesters] = useState<string[]>(() => {
        let saved = localStorage.getItem("semesters");

        if (saved !== null) {
            try {
                let data = JSON.parse(saved);

                if (Array.isArray(data)) {
                    return [...new Set([
                        "Fall 2026",
                        ...data.filter(
                            (item): item is string =>
                                typeof item === "string"
                        )
                    ])];
                }
            } catch {
                console.log("Could not load semesters");
            }
        }

        return ["Fall 2026"];
    });

    const [semester, setSemester] = useState(
        () => localStorage.getItem("selectedSemester") || "Fall 2026"
    );

    const [name, setName] = useState("");
    const [grade, setGrade] = useState("A");
    const [credits, setCredits] = useState("");

    useEffect(() => {
        localStorage.setItem("courses", JSON.stringify(courses));
    }, [courses]);

    useEffect(() => {
        localStorage.setItem("semesters", JSON.stringify(semesters));
        localStorage.setItem("selectedSemester", semester);
    }, [semesters, semester]);

    function addSemester() {
        let name = prompt("Semester Name (Example: Spring 2027):");

        if (name === null || name.trim() === "") {
            return;
        }

        name = name.trim();

        if (semesters.includes(name)) {
            alert("Semester already exists.");
            return;
        }

        setSemesters([...semesters, name]);
        setSemester(name);
    }

    function addCourse() {
        if (name.trim() === "" || credits.trim() === "" ||
            !Number.isFinite(Number(credits)) ||
            Number(credits) <= 0) {
            return;
        }

        setCourses([...courses, {
            name: name.trim(),
            grade: grade,
            credits: Number(credits),
            assignments: [],
            semester: semester
        }]);

        setName("");
        setCredits("");
    }

    function removeCourse(index: number) {
        setCourses(courses.filter((_, i) => i !== index));
    }

    function editCourse(index: number) {
        let course = courses[index];

        let newName = prompt("Course Name:", course.name);
        let newGrade = prompt("Letter Grade:", course.grade);
        let newCredits = prompt("Credits:", String(course.credits));

        if (newName === null || newGrade === null ||
            newCredits === null) {
            return;
        }

        newGrade = newGrade.trim().toUpperCase();

        if (newName.trim() === "" || points[newGrade] === undefined ||
            newCredits.trim() === "" ||
            !Number.isFinite(Number(newCredits)) ||
            Number(newCredits) <= 0) {
            alert("Invalid course information.");
            return;
        }

        let updated = [...courses];

        updated[index] = {
            ...course,
            name: newName.trim(),
            grade: newGrade,
            credits: Number(newCredits)
        };

        setCourses(updated);
    }

    function saveAssignment(courseIndex: number, index = -1) {
        let course = courses[courseIndex];
        let old = course.assignments[index];

        let name = prompt("Assignment Name:", old?.name || "");

        if (name === null || name.trim() === "") {
            return;
        }

        let input = prompt(
            "Score (blank if not graded):",
            old?.score?.toString() ?? ""
        );

        if (input === null) {
            return;
        }

        let score = input.trim() === "" ? null : Number(input);

        if (score !== null &&
            (!Number.isFinite(score) || score < 0 || score > 100)) {
            alert("Invalid score.");
            return;
        }

        let weightInput = prompt(
            "Weight (%):",
            old?.weight?.toString() ?? ""
        );

        if (weightInput === null || weightInput.trim() === "") {
            return;
        }

        let weight = Number(weightInput);

        if (!Number.isFinite(weight) || weight <= 0 || weight > 100) {
            alert("Invalid weight.");
            return;
        }

        let dueDate = prompt(
            "Due Date (YYYY-MM-DD):",
            old?.dueDate ?? ""
        );

        if (dueDate === null) {
            return;
        }

        dueDate = dueDate.trim();

        if (dueDate !== "" &&
            !/^\d{4}-\d{2}-\d{2}$/.test(dueDate)) {
            alert("Use YYYY-MM-DD.");
            return;
        }

        let status = prompt(
            "Completed? (yes/no):",
            old?.completed ? "yes" : "no"
        );

        if (status === null) {
            return;
        }

        status = status.trim().toLowerCase();

        if (status !== "yes" && status !== "no") {
            alert("Enter yes or no.");
            return;
        }

        let completed = status === "yes";
        let assignments = [...course.assignments];

        let assignment = {
            name: name.trim(),
            score: score,
            weight: weight,
            dueDate: dueDate,
            completed: completed
        };

        if (index === -1) {
            assignments.push(assignment);
        } else {
            assignments[index] = assignment;
        }

        let updated = [...courses];

        updated[courseIndex] = {
            ...course,
            assignments: assignments
        };

        setCourses(updated);
    }

    function removeAssignment(courseIndex: number, index: number) {
        let updated = [...courses];
        let course = updated[courseIndex];

        updated[courseIndex] = {
            ...course,
            assignments: course.assignments.filter(
                (_, i) => i !== index
            )
        };

        setCourses(updated);
    }

    const semesterCourses = courses.filter(course =>
        (course.semester ?? "Fall 2026") === semester
    );

    return (
        <div>
            <h1>Better Grade Calculator</h1>

            <h2>Select Semester</h2>

            <select
                value={semester}
                onChange={e => setSemester(e.target.value)}
            >
                {semesters.map(s => (
                    <option key={s} value={s}>
                        {s}
                    </option>
                ))}
            </select>

            <button onClick={addSemester}>
                Add Semester
            </button>

            <CourseList
                courses={courses}
                semester={semester}
                editCourse={editCourse}
                removeCourse={removeCourse}
                saveAssignment={saveAssignment}
                removeAssignment={removeAssignment}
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

            <hr />

            <h2>
                {semester} GPA: {calculateGPA(semesterCourses).toFixed(2)}
            </h2>
        </div>
    );
}

export default App;

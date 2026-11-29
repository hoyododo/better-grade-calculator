
import { useState, useEffect } from "react";
import CourseList from "./components/CourseList";
import { calculateGPA, points } from "./utils/gpa";
import type { Course } from "./utils/gpa";

function App() {
    
    const [courses, setCourses] = useState<Course[]>(() => {
        let saved = localStorage.getItem("courses");

        if (saved !== null) {
            try {
                return JSON.parse(saved);
            } catch {
                return [];
            }
        }

        return [
        {
            name: "CS 18000",
            grade: "A",
            credits: 4,
            assignments: [
                {
                    name: "Homework 1",
                    score: 95,
                    weight: 20,
                    dueDate: "2026-12-01",
                    completed: true
                },
                {
                    name: "Homework 2",
                    score: null,
                    weight: 20,
                    dueDate: "2026-12-05",
                    completed: false
                }
            ]
        }
        ,
        {
            name: "MA 26100",
            grade: "B",
            credits: 4,
            assignments: []
        },
        {
            name: "BIO 11000",
            grade: "A-",
            credits: 3,
            assignments: []
        }
    ];

    });

    const [name, setName] = useState("");
    const [grade, setGrade] = useState("A");
    const [credits, setCredits] = useState("");


    useEffect(() => {
        localStorage.setItem("courses", JSON.stringify(courses));
    }, [courses]);


    function addCourse() {
        if (name.trim() === "" || credits.trim() === "" ||
            !Number.isFinite(Number(credits)) || Number(credits) <= 0) {
            return;
        }

        setCourses([...courses, {
            name: name,
            grade: grade,
            credits: Number(credits),
            assignments: []
        }]);

        setName("");
        setCredits("");
    }

    function removeCourse(index: number) {
        setCourses(courses.filter((_, i) => i !== index));
    }

    function editCourse(index: number) {
        let course = courses[index];

        let name = prompt("Course Name:", course.name);
        let grade = prompt("Grade:", course.grade);
        let credits = prompt("Credits:", String(course.credits));

        if (name === null || grade === null || credits === null) {
            return;
        }

        grade = grade.trim().toUpperCase();

        if (name.trim() === "" || points[grade] === undefined ||
            credits.trim() === "" || !Number.isFinite(Number(credits)) ||
            Number(credits) <= 0) {
            return;
        }

        let updated = [...courses];
        updated[index] = {
            ...course,
            name: name,
            grade: grade,
            credits: Number(credits)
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
            return;
        }

        let weightInput = prompt(
            "Weight (%):",
            old?.weight.toString() ?? ""
        );

        if (weightInput === null || weightInput.trim() === "") {
            return;
        }

        let weight = Number(weightInput);

        if (!Number.isFinite(weight) || weight <= 0 || weight > 100) {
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

        if (dueDate !== "" && !/^\d{4}-\d{2}-\d{2}$/.test(dueDate)) {
            alert("Use YYYY-MM-DD for the due date.");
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

        if (index === -1) {
            assignments.push({
                name: name,
                score: score,
                weight: weight,
                dueDate: dueDate,
                completed: completed
            });
        } else {
            assignments[index] = {
                name: name,
                score: score,
                weight: weight,
                dueDate: dueDate,
                completed: completed
            };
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
            assignments: course.assignments.filter((_, i) => i !== index)
        };

        setCourses(updated);
    }

    return (
        <div>
            <h1>Better Grade Calculator</h1>

            <CourseList
                courses={courses}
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

           
            <button
                className="border bg-gray-200 px-3 py-1 m-1  cursor-pointer"
                onClick={addCourse}
            >
                Add Course
            </button>


            <h2>Semester GPA: {calculateGPA(courses).toFixed(2)}</h2>
        </div>
    );
}

export default App;

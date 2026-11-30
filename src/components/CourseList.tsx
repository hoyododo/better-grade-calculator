
import type { Course } from "../utils/gpa";
import { calculateWeightedGrade } from "../utils/gpa";

type Props = {
    courses: Course[];
    semester: string;
    editCourse: (index: number) => void;
    removeCourse: (index: number) => void;
    saveAssignment: (courseIndex: number, index?: number) => void;
    removeAssignment: (courseIndex: number, index: number) => void;
};

function CourseList({ courses, semester, editCourse, removeCourse,
    saveAssignment, removeAssignment }: Props) {

    const buttonStyle = "border bg-gray-200 px-3 py-1 m-1 rounded cursor-pointer";

    function gradeText(course: Course) {
        let grade = calculateWeightedGrade(course);

        if (grade === null) {
            return "N/A";
        }

        return grade.toFixed(2) + "%";
    }

    return (
        <div>
            <h2>My Courses</h2>

            {courses.map((course, i) => {
                if ((course.semester ?? "Fall 2026") !== semester) {
                    return null;
                }

                return (
                    <div key={i}>
                        <h3>
                            {course.name} - {course.grade} -
                            {course.credits} credits
                        </h3>

                        <p>
                            Current Grade: {gradeText(course)}
                        </p>

                        <button
                            className={buttonStyle}
                            onClick={() => editCourse(i)}
                        >
                            Edit Course
                        </button>

                        <button
                            className={buttonStyle}
                            onClick={() => removeCourse(i)}
                        >
                            Remove Course
                        </button>

                        <h4>Upcoming Assignments</h4>

                        {course.assignments.map((assignment, j) => {
                            if (assignment.completed) {
                                return null;
                            }

                            return (
                                <p key={j}>
                                    {assignment.name} -
                                    Due: {assignment.dueDate || "No date"} -
                                    Weight: {assignment.weight}%

                                    <button
                                        className={buttonStyle}
                                        onClick={() => saveAssignment(i, j)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className={buttonStyle}
                                        onClick={() => removeAssignment(i, j)}
                                    >
                                        Remove
                                    </button>
                                </p>
                            );
                        })}

                        <hr />

                        <h4>Completed Assignments</h4>

                        {course.assignments.map((assignment, j) => {
                            if (!assignment.completed) {
                                return null;
                            }

                            return (
                                <p key={j}>
                                    {assignment.name} -
                                    {assignment.score === null
                                        ? " Not graded"
                                        : " " + assignment.score + "%"}
                                    {" - Weight: " + assignment.weight + "%"}

                                    <button
                                        className={buttonStyle}
                                        onClick={() => saveAssignment(i, j)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className={buttonStyle}
                                        onClick={() => removeAssignment(i, j)}
                                    >
                                        Remove
                                    </button>
                                </p>
                            );
                        })}

                        <button
                            className={buttonStyle}
                            onClick={() => saveAssignment(i)}
                        >
                            Add Assignment
                        </button>

                        <hr />
                    </div>
                );
            })}
        </div>
    );
}

export default CourseList;

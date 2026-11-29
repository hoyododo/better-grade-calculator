
import type { Course } from "../utils/gpa";

type Props = {
    courses: Course[];
    editCourse: (index: number) => void;
    removeCourse: (index: number) => void;
    saveAssignment: (courseIndex: number, index?: number) => void;
    removeAssignment: (courseIndex: number, index: number) => void;
};

function CourseList({ courses, editCourse, removeCourse,
    saveAssignment, removeAssignment }: Props) {

    return (
        <div>
            <h2>My Courses</h2>

            {courses.map((course, i) => (
                <div key={i}>
                    <h3>{course.name} - {course.grade} - {course.credits} credits</h3>

                    <button onClick={() => editCourse(i)}>Edit</button>
                    <button onClick={() => removeCourse(i)}>Remove</button>

                    <h4>Assignments</h4>

                    {course.assignments.map((assignment, j) => (
                        <p key={j}>
                            {assignment.name} - {assignment.score === null
                                ? "Not graded" : assignment.score + "%"}

                            <button onClick={() => saveAssignment(i, j)}>Edit</button>
                            <button onClick={() => removeAssignment(i, j)}>Remove</button>
                        </p>
                    ))}

                    <button onClick={() => saveAssignment(i)}>
                        Add Assignment
                    </button>

                    <hr />
                </div>
            ))}
        </div>
    );
}

export default CourseList;


import type { Course } from "./gpa";

type Props = {
    courses: Course[];
    removeCourse: (index: number) => void;
};

function CourseList({ courses, removeCourse }: Props) {
    return (
        <div>
            <h2>My Courses</h2>

            {courses.map((course, index) => (
                <p key={index}>
                    {course.name} - {course.grade} -
                    {course.credits} credits

                    <button onClick={() => removeCourse(index)}>
                        Remove
                    </button>
                </p>
            ))}
        </div>
    );
}

export default CourseList;

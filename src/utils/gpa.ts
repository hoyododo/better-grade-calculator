
export type Assignment = {
    name: string;
    score: number | null;
};

export type Course = {
    name: string;
    grade: string;
    credits: number;
    assignments: Assignment[];
};

export const points: Record<string, number> = {
    "A+": 4.0, "A": 4.0, "A-": 3.7,
    "B+": 3.3, "B": 3.0, "B-": 2.7,
    "C+": 2.3, "C": 2.0, "C-": 1.7,
    "D+": 1.3, "D": 1.0, "D-": 0.7,
    "F": 0
};

export function calculateGPA(courses: Course[]) {
    let totalPoints = 0;
    let totalCredits = 0;

    for (let course of courses) {
        totalPoints += points[course.grade] * course.credits;
        totalCredits += course.credits;
    }

    if (totalCredits === 0) {
        return 0;
    }

    return totalPoints / totalCredits;
}

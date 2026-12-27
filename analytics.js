export function calculateClassAverage(students, courseId) {
  const grades = students.flatMap((student) =>
    student.courses
      .filter((entry) => entry.courseId === courseId)
      .map((entry) => entry.grade)
  );

  if (grades.length === 0) {
    return 0;
  }

  const sum = grades.reduce((acc, grade) => acc + grade, 0);
  return sum / grades.length;
}

export function findTopStudent(students) {
  if (!Array.isArray(students) || students.length === 0) {
    return null;
  }

  return students.reduce((best, current) =>
    current.getAverage() > best.getAverage() ? current : best
  );
}

export function filterStudents(students, criteriaFn) {
  return students.filter(criteriaFn);
}
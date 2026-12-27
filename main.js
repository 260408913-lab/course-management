import { Student } from "./models.js";
import { fetchStudents } from "./database.js";
import { calculateClassAverage, findTopStudent, filterStudents } from "./analytics.js";

fetchStudents((rawStudents) => {
  console.log("Data received!\n");

  const students = rawStudents.map(
    (record) => new Student(record.id, record.name, record.courses)
  );

  console.log("Testing Immutability:");
  console.log(`Original ID: ${students[0].id}`);
  console.log("Attempting to change ID to 999...");
  students[0].id = 999;
  console.log(`Final ID: ${students[0].id} (Success: ID did not change)\n`);

  const course101Avg = calculateClassAverage(students, 101);
  const topStudent = findTopStudent(students);
  const course102Students = filterStudents(students, (student) =>
    student.courses.some((entry) => entry.courseId === 102)
  );

  console.log("--- Analytics Report ---");
  console.log(`Class Average for Course 101: ${course101Avg.toFixed(2)}`);
  if (topStudent) {
    console.log(`Top Student: ${topStudent.name} (Average: ${topStudent.getAverage()})`);
  }
  console.log(`Students in Course 102: ${course102Students.map((s) => s.name).join(", ")}`);
});
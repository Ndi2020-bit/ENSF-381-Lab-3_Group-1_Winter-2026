// Exercise 3A: Arrays and Basic Methods
let classRoster = ["Alice", "Tom", "Charlie", "Diana", "Evan"];

console.log("toString result:", classRoster.toString());
console.log("Original array still unchanged:", classRoster);

classRoster.push("Fiona");
classRoster.push("Nancy");

let removedStudent = classRoster.shift();
console.log("Removed student (shift):", removedStudent);

console.log("Updated classRoster:", classRoster);
console.log("Updated length:", classRoster.length);

// Exercise 3B: Objects with Nested Structures
const classInfo = {
  className: "ENSF381: Full-Stack Web Development",
  instructor: "Dr. Smith",
  students: classRoster,
  details: {
    semester: "Winter",
    year: 2025
  }
};

classInfo.schedule = ["Monday", "Wednesday", "Friday"];
classInfo.instructor = "Dr. Abdellatif";

console.log("className:", classInfo.className);
console.log("instructor:", classInfo.instructor);
console.log("students:", classInfo.students);

console.log("semester (nested):", classInfo.details.semester);

console.log("Full classInfo object:", classInfo);

// Destructuring from object
const { className, students } = classInfo;
console.log("Destructured className:", className);
console.log("Destructured students:", students);

// Destructuring nested details
const { semester, year } = classInfo.details;
console.log("Destructured semester:", semester);
console.log("Destructured year:", year);

// Destructuring from array
const [student1, student2, ...remainingStudents] = classRoster;
console.log("student1:", student1);
console.log("student2:", student2);
console.log("remainingStudents:", remainingStudents);

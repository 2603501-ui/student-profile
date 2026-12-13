console.log("--- Task 1 ---");
console.log("JavaScript is connected");

const statusParagraph = document.getElementById("status");
const changeButton = document.getElementById("changeButton");

changeButton.addEventListener("click", function() {
    statusParagraph.textContent = "Button clicked successfully";
});

console.log("--- Task 2 ---");
const studentName = "Sara";
let marks = 72;
const bonusMarks = 5;

console.log("Student Name:", studentName);
console.log("Initial Marks:", marks);

marks = marks + bonusMarks;
console.log("Updated Marks:", marks);

console.log("Type of studentName:", typeof studentName);
console.log("Type of marks:", typeof marks);

console.log("Are updated marks 50 or above?", marks >= 50);

console.log("--- Task 3 ---");
function showGrade(studentMarks) {
    let grade;
    if (studentMarks >= 80) {
        grade = "A";
    } else if (studentMarks >= 70) {
        grade = "B";
    } else if (studentMarks >= 60) {
        grade = "C";
    } else if (studentMarks >= 50) {
        grade = "D";
    } else {
        grade = "F";
    }
    console.log("Marks:", studentMarks, "-> Grade:", grade);
}

showGrade(85);
showGrade(65);
showGrade(40);


console.log("--- Task 4 ---");
function checkResult(marks) {
    if (marks >= 50) {
        return "PASS";
    } else {
        return "FAIL";
    }
}

console.log("Result for 75:", checkResult(75));
console.log("Result for 35:", checkResult(35));


console.log("--- Task 5 ---");
const sampleMarks = [62, 75, 81, 49, 90];

console.log("First mark (index 0):", sampleMarks[0]);
console.log("Third mark (index 2):", sampleMarks[2]);

console.log("All five marks:");
for (let i = 0; i < sampleMarks.length; i++) {
    console.log(sampleMarks[i]);
}

console.log("--- Task 6 ---");
const student = {
    name: "Meerab",
    rollNumber: "2603501",
    marks: 88
};

console.log("Student Name:", student.name);
console.log("Student Marks:", student.marks);

const jsonText = JSON.stringify(student);
console.log("JSON Text:", jsonText);

const parsedStudent = JSON.parse(jsonText);
console.log("Parsed Roll Number:", parsedStudent.rollNumber);


const firstMarksInput = document.getElementById("firstMarks");
const secondMarksInput = document.getElementById("secondMarks");
const addButton = document.getElementById("addButton");
const totalParagraph = document.getElementById("total");

addButton.addEventListener("click", function() {
    const num1 = Number(firstMarksInput.value);
    const num2 = Number(secondMarksInput.value);
    const sum = num1 + num2;
    totalParagraph.textContent = "Total: " + sum;
});
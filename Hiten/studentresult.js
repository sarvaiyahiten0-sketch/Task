let students = [
    { name: "rahul", marks: 85 },
    { name: "smit", marks: 72 },
    { name: "rudra", marks: 35 },
    { name: "hiten", marks: 87 },
    { name: "neha", marks: 40 }
];


let results = students.map(student => ({
    ...student,
    status: student.marks >= 40 ? "pass" : "fail"
}));

let passedStudents = results.filter(
    student => student.status === "pass"
);

let totalMarks = students.reduce(
    (total, student) => total + student.marks,
    0
);

let average = totalMarks / students.length;

console.log("All Students:");

results.forEach(student => {
    console.log(
        `Name: ${student.name}, Marks: ${student.marks}, Result: ${student.status}`
    );
});


console.log("\nPassed Students:");

passedStudents.forEach(student => {
    console.log(`${student.name} - ${student.marks}`);
});

console.log(`\nTotal Marks: ${totalMarks}`);

console.log(`Average Marks: ${average}`);
let students = [
    { name: "Alice", marks: [85, 90, 88] },
    { name: "Bob", marks: [75, 80, 70] },
    { name: "Charlie", marks: [95, 92, 96] }
];

function calculateAverage(marks) {
    let sum = 0;

    for (let i = 0; i < marks.length; i++) {
        sum += marks[i];
    }

    return sum / marks.length;
}

// Display student averages
students.forEach(student => {
    let avg = calculateAverage(student.marks);
    console.log(student.name + " Average:", avg);
});
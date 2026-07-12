let students = [
    {name: "ketan", marks: 85},
    {name: "parth", marks: 75},
    {name: "diya", marks: 35}
];
let topstudents = students.filter(student => student.marks>70);
console.log(topstudents);
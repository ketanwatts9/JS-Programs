let student = {
    name: "Ketan",
    age: 18,
    course: "BTech"
};

console.log(student);
console.log(student.name);   
console.log(student["age"]); 
student.city = "Delhi";
console.log(student);
student.age = 19;
console.log(student.age); 
delete student.course;
console.log(student);
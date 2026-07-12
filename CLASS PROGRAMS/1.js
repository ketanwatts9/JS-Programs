let name = "ketan";
let subject = "Java Script";
let marks = 85;
let percentage = 85.5;
let ispass = true;
let result;
let attendance = null;
let student = {
    name: "ketan",
    rollno: 83,
    course: "BE",
    ispresent: true
}
console.log("student name:",name);
console.log("Subject:",subject);
console.log("marks:",marks);
console.log("percentage:",percentage,"%");
console.log("is student passed?:",ispass);
console.log("result:",result);
console.log("attendance:",attendance);
console.log(student);
console.log("student name:",student.name);

let subjects = ["maths","physics","Javascript"];
console.log(subjects);
console.log("first subject:",subjects[0]);

let id = Symbol("studentID");
console.log(id);

let bignumber = 12345432123456789087654321456543212345654321234565432n;
console.log(typeof bignumber);

let value = 10;
console.log(typeof value);
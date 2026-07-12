const users = [
  { name: "A", age: 10 },
  { name: "B", age: 20 }
];
let jsondata = JSON.stringify(users);
let result = JSON.parse(jsondata);
console.log(result);
console.log(result[1].name);
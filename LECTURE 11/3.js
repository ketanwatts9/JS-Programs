let p1 = new Promise(resolve => setTimeout(() => resolve("First"), 3000));
let p2 = new Promise(resolve => setTimeout(() => resolve("Second"), 1000));

Promise.all([p1, p2])
.then(result => console.log(result));

Promise.race([p1, p2])
.then(result => console.log(result));
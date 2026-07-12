let car = {
    brand : "SUV",
    model : 2023,
    year : 2024
};
console.log(car);
for(let key in car){
    console.log(key);
}
for(let key in car){
    console.log(car[key]);
}
for(let key in car){
    console.log(key,":",car[key]);
}
count = 0;
for(let key in car){
    count++;
}
console.log(count);
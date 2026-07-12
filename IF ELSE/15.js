let a = 5;
let b = 7;
let c = 4;
if(a===b&&b===c){
    console.log('equilateral');
}
else if(a==b||b==c||a==c){
    console.log('isosceles');
}
else{
    console.log('scalene');
}
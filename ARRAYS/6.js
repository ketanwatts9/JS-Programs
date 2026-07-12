let marks = [1,2,3,4,5];
let total = 0;
for(let i = 0;i<marks.length;i++){
    console.log(marks[i]);
    total += marks[i];
}
console.log("total:",total);
console.log("avg:",total/5);
if((total/5)>=40){
    console.log("Pass");
}
else{
    console.log("Fail");
}
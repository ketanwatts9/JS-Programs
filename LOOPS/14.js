let n = 123;
let str_n = n;
let count = n.toString.length;
let sum = 0;
while(n>0){
    let digit = n%10;
    sum += digit**count;
    n = Math.floor(n/10);
}
if(sum===str_n){
    console.log('armstrong');
}
else{
    console.log('not armstrong');
}
let n = prompt("enter n:");
let arr = [];
for(let i = 1;i<=n;i++){
    arr[i-1] = i;
}
let sum = arr.reduce((prev,current)=>{
    return prev +current;
});
let product = arr.reduce((prev,current)=>{
    return prev*current;
});
console.log(sum);
console.log(product);
let arr = [85,97,44,37,76,60];
let n = arr.length;
let total = 0;
for(let i = 0;i<n;i++){
    total += arr[i];
}
console.log("average: ",total/n);
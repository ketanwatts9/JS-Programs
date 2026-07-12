let arr = [250, 645, 300, 900, 50];
for(let i = 0; i < arr.length; i++){
    arr[i] = arr[i] - (0.1*arr[i]);
}
console.log(arr);
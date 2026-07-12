function mymap(arr,callback){
    let result = [];
    for(let i = 0;i<arr.length;i++){
        result.push(callback(arr[i],i,arr));
    }
    return result;
}
const arr = [1,2,3,4];
const squared = mymap(arr, num => num*num);
console.log(squared);
let nums = [10, 20, 30, 40, 50];
for (let i = 0; i < nums.length; i++) {
    console.log(nums[i]);
}
let total = 0;
for (let i = 0; i < nums.length; i++) {
    total += nums[i];
}
let average = total / nums.length;
let result = {
    total: total,
    average: average
};
console.log(result);
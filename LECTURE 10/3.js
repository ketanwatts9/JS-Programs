Promise.resolve(5)
.then(function(num) {
    return num * 2;
})
.then(function(result) {
    return result + 10;
})
.then(function(finalResult) {
    console.log(finalResult);
});
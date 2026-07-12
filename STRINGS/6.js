let word = 'ketan';
let count = 0;
for(let ch of word){
    if('aeiou'.includes(ch)) count++;
}
console.log(count);
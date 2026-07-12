let str = 'ketan';
let result = '';
for(let ch of str){
    if('aieou'.includes(ch)) result+='*';
    else result+=ch;
}
console.log(result);
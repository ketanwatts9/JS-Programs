let str1 = 'keetan';
let str2 = 'taken';
let s1 = str1.split('').sort().join('');
let s2 = str2.split('').sort().join('');
if(s1===s2){
    console.log('anagram');
}else{
    console.log('not anagram');
}
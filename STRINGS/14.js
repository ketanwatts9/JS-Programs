let sent = 'i am learning js';
let longest = '';
let words = sent.split(' ');
for(let word of words){
    if(word.length>longest.length){
        longest=word;
    }
}
console.log(longest);
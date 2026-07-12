let word = 'madam';
let original = word;
let rev = '';
for(let i=word.length-1;i>=0;i--) rev += word[i];
if(rev===original) console.log('palindrome');
else console.log('not palindrome');
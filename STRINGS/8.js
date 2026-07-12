let str = 'i am learning cpp';
let result = '';
for(let ch of str){
    if((ch>='a'&&ch<='z')||(ch>='A'&&ch<='Z')){
        result+=ch;
    }
}
console.log(result);
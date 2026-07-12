let str = 'KetAn';
let result = '';
for(let ch of str){
    if(ch>='A'&&ch<='Z'){
        result += ch.toLowerCase();
    }
    else{
        result += ch.toUpperCase();
    }
}
console.log(result);
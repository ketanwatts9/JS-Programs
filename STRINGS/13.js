let str = 'aaabbccc';
let result = '';
let count = 1;
for(i=0;i<str.length;i++){
    if(str[i]==str[i+1]){
        count++
    }else{
        result+=str[i]+count;
    }
}
console.log(result);
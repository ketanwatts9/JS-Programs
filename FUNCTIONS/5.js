function vowel(str){
    let count = 0;
    for(let i = str.length-1;i>=0;i--){
        if(str[i] === "a"||str[i] === "e"||str[i] === "i"||str[i] === "o"||str[i] === "u"){
            count++;
        }
    }
    console.log(count);
}
let str = "ketan";
vowel(str);
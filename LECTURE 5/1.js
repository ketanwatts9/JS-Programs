function vowel(str){
    let count = 0;
    for(const ch of str){
    if(ch === "a"||ch === "e"||ch === "i"||ch === "o"||ch === "u"){
        count += 1;
    }else{
        continue;
    }
    }
    console.log("number of vowels are:",count);
}
let str = "ketan"
vowel(str);
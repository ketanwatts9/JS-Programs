function rev(str){
    let reversed ="";
    for(let i = str.length-1;i>=0;i--){
        reversed += str[i];
    }
    return reversed;
}
rev1 = rev("ketan");
rev2 = rev("ketasn");
console.log(rev1);
console.log(rev2);
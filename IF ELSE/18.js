let units = 100;
let rate;
if(units>= 0 && units<=100){
    rate = units*5;
}
else if(units > 100 && units <= 200){
    rate = 100*5 + (units-100)*7;
}
else{
    rate = 100*5 + 100*7 + (units-200)*10;
}
console.log(rate);
let amount=10000;
let discount;
if(amount>5000){
    discount = amount*0.2;
}
else if(amount>2000){
    discount = amount*0.1;
}
else{
    discount = 0;
}
console.log(discount);
let gamenum = 25;
let usernum;
let count = 0;
usernum = prompt("enter num:");
while(usernum!=gamenum){
    usernum = prompt("again enter num:");
    count++;
}
console.log("congratulations! you entered right number");
console.log('total tries:',count);
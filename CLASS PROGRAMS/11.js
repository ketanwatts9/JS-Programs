function greetfactory(greeting){
    return function(name){
        console.log(greeting+','+name);
    };
}
let sayHello = greetfactory("Hello");
let sayHi = greetfactory("Hi");
sayHello("Angad");
sayHi("diya");

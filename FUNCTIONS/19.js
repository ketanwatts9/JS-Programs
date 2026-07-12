function outer(){
    return function(){
        console.log("hello");
    };
}
const fn = outer();
fn();
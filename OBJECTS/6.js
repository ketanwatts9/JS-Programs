let employee = {
    id : 202,
    name : "ketan",
    address : {
        city : "JBD",
        pincode : 152024 
    }
}
console.log(employee.address.city);
employee.address.pincode = 123343;
console.log(employee);
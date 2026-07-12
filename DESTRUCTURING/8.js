const person = {
  name: "Ketan",
  address: {
    city: "Astana",
    country: "Kazakhstan"
  }
};
let {address:{city}} = person;
console.log(city);
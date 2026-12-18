// ! for-in Loop : Used to iterate upon Object Keys.

// ex:

let details = {
  Name: "Redmi Note 9",
  Battry: "5000mah",
  price: 12000,
};

for (let i in details) {
  console.log(i);
  console.log(i.values); // its returnong "3 undefined".
  console.log(details[i]); // it returns the values.
}

// ex2:

let produtDetails = {
  Name: "Redmi Note 9",
  Battry: "5000mah",
  price: 12000,
};

for (let i in produtDetails) {
  console.log(i);
  console.log(i.values); // its returnong "3 undefined".
  console.log(details[i]); // it returns the values.
}

//! 6. TERNARY / CONDITIONAL OPERATOR
//!Syntax: condition ? trueBlock : falseBlock

//* EXAMPLE 1
let attendingJsClass = false;
attendingJsClass
  ? console.log("Js chala easy subject")
  : console.log("Js chala difficult subject");

//* EXAMPLE 2
let value = 5;
let result =
  value % 2 == 0 ? value + " is a even number" : value + " is a odd number";
console.log(result);

// ! Scope : it is a area / region where our variables can be accessed or used. we can Acces it Directly anywhere inside the same File.
// ? Tree types:

// ? 1.Global Scope: The outermost level of your file (outside any function or { } block). Variables declared here can be accessed from anywhere in your code.

// var a = 10;
// let b = 20;
// const c = 30;

// * Accessing Direcly
// console.log(a);
// console.log(b);
// console.log(c);

// * Accessing inside Function
function demo1() {
  //   const a = "Bhanu"; // if we declare the variable with same name inside the local Scope then priority will be given to local Scope.
  //   console.log(a);
  //   console.log(b);
  //   console.log(c);
}

demo1(); // function calling Satement.

// * Accesing inside Block
{
  //   console.log(a);
  //   console.log(b);
  //   console.log(c);
}

// TODO ( Global vs Script )
//  Only the variable declared using var keyword are accessible through window Object.

// ? 2. Local / Function Scope : variables declared and accessed only inside Function.

// function demo2() {
//   {
//     var sub1 = "HTML";
//     var sub2 = "Css";
//     var sub3 = "Js";
//   }

//   //* Even Though the variables decalred inside the block which is inside a function let and const can't be accessed outside the block which is
//   //* inside the function Therefore only var belongs to local / function Scope.

//   console.log(sub1);
//   console.log(sub2);
//   console.log(sub3);
// }
// demo2();

//? 3.Block Scope: Variables declared with let or const inside any pair of curly braces { } (such as an if statement or a for loop) 
// ?  can only be accessed inside those braces. (Note: var ignores block scope!)
// {
//   var name1 = "Monty";
//   let name2 = "Pavan";
//   const name3 = "Ajit";

//   console.log(name1);
//   console.log(name2);  // if we write the block SCope inside the Function Scope and declare var key word variable then that var will eskape the 
//                        // block SCope to Function Scope.
//   console.log(name3);
// }

// ? Lexical Scope : if we have nested Functions (or) Blocks The Variables declared in Outer function can be Accessable in inner Function.

outer();

function outer() {
  let user = "Someone";
  let age = 20;
  function inner() {
    console.log(age);
  }
  inner();
}

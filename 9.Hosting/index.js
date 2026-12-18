// ! Hosting :
// * is is defult mechanisum.
// * is a process of moving the declarations of variables and functions are moved to the top of thir scope.
// !Hoisting: A behind-the-scenes process where the JavaScript engine scans your code before running it and allocates memory for all
// !          declarations at the top of their scope. (Only the declaration is moved—never the assigned value!)

// TODO  Functions :

//  ? Function Declarations (Fully Hoisted)

// * Standard functions are hoisted completely (both their name and their code body), so you can call them before they are written in the file:

// greet(); // Works! Output: "Hello from Node.js"

// function greet() {
//     console.log("Hello from Node.js");
// }

// TODO Variables :

// ? 1.var Variables (Hoisted & Initialized as undefined)

// * JavaScript moves var x to the top and gives it a temporary value of undefined until execution reaches your assignment line:

// console.log(city); // Output: undefined (Does NOT crash!)
// var city = "Hyderabad";
// console.log(city); // Output: Hyderabad

// ? let and const Variables (Hoisted into the Temporal Dead Zone)

// * let and const are hoisted in memory, but JavaScript refuses to let you touch them until the actual declaration line runs:

// console.log(course); // ERROR! ReferenceError: Cannot access 'course' before initialization
// const course = "Node.js";
// console.log(course);    // Output: Node.js

//  ? Arrow Functions (const fn = () => {})

// * Because an arrow function is stored inside a const (or let / var) variable, it follows variable hoisting rules, not function declaration rules—you cannot call it before its line:

// sayHi(); // ERROR! ReferenceError (stuck in TDZ)
// const sayHi = () => console.log("Hi!");
// sayHi();    // Works!

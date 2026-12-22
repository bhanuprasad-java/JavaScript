// ! 2. Function Expression : if functions are Stored in a Variable, they are reffferd as function Expression
// ! Functions are treted like Variables.

// ? Ex :
// let go = function anything() {
//   // when we Strore Function in a Variable we cant access Function By its name insted we will acess it by variable name.
//   console.log("Hello Guys");
// };

// anything(); // Error Becuse we Stored Function in a Variable.

// go()

// TODO i) Anomymous Function : A Function which dose't have name is callled as Anomymous Function.
// TODO    we Store them in a Variable to Access them, Commonly used as Callback Functions.

// ? Ex1 :
// let something = function () {
//   console.log("How are You");
// };

// something();

// ? Ex 2 :
// let add = function (a, b) {
//   console.log(a + b);
// };

// add(5, 7);
// add(4, 9);

// ? Ex 3 :
// let wish = function (user) {
//   return "Welcome " + user;
// };

// console.log(wish("Pavan"));

// TODO ii) Arrow Functions :
// TODO     These are introduced in 2015 (ES 6).
// TODO     Shorter Syntax to Create a Function.
// TODO     dosen't have fuction keyword as well as function name.
// TODO     used in modren js and react js.
// TODO     also known as lamda Expression.

// ? Ex 1 : (Normal Arrow Function)
// let breakfast = () => {
//   console.log("HEllo Guys");
// };

// breakfast();

// ? EX 2 : (Parameterised Arrow Function)
// let div = (a, d) => {
//   console.log(a ** d);
// };

// div(2, 3);

// ? Ex 3 : (Return type Arrow Function)
// let head = () => {
//   return "BOSDK";
// };

// console.log(head());

// ? Types (Based on return Keyword)

// * a) Explicit Return Arrow Function
// if you need to return a Value and if you use return key word then we use this.

// let explicit = (a, b) => {
//   return a + b;
// };

// console.log(explicit(29, 50));

// * b) Implicit Return Arrow Function
// if you need to return a value and if you use don't use return keyword then we use this.

// let implicit = (a, b) => {
//   return a - b;
// };

// console.log(implicit(45, 74));

// ? Behaviour

// * a)Single Parameter (No need to Specify parenthesis for parameters)
// const askSomthing = (msg) => msg;

// console.log(askSomthing("How are you"));

// * b)No Parameters (If there are no parametets then we can replace parenthesis with underscore)
// const hadChai = (_) => true;

// console.log(hadChai());

// ? iii) Immidiatky Invoked Function expression (IIFE)
// * This Type of function are expressed immidialtly after their declaration.
// * This type of functions are wrapped inside () and excuted immediatly using the pair of paranthesis.
// * These are Single time use.
// * and Avoids Global Scope Polution.

// Ex 1 :

// (() => {
//   console.log("Please dont be late to the Class");
// })();

// Ex 2 :

// (function (a, b) {
//   console.log(a + b);
// })(10, 20);

// Ex 3 :

// (() => {
//   var tariner = "Ajit";
//   console.log(tariner);
// })();

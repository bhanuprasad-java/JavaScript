// ! Higher Order Functions (HOF) :
// * A Function can Be Called HOF if -
// *    i) Function takes Another Function as A argument.
// *    ii) Function returns the Another Function.

// ? i) Function takes Another Function as a Argument :

// ? Ex 1 :

// function user(tariner, msg, fn) {
//   return fn(tariner, msg); // askQuestion("Pavan", "How are you doing")
// }
// function askQuestion(tariner, msg) {
//   console.log("Hello" + tariner + " " + msg);
// }
// user("Pavan", "How Is Your Life Going" + askQuestion);

// ? Ex 2 :

// let add = (a, b) => a + b;
// let sub = (a, b) => a - b;
// let mul = (a, b) => a * b;
// let div = (a, b) => a / b;

// let calculator = (a, b, fn) => {
//   return (a, b);
// };

// ? ii) Function returning Another Function

// ? Ex 1 :
// function outer() {
//   console.log("Outer Function Excuted");
//   return function inner() {
//     console.log("Inner Function Excuted.");
//   };
// }

// * Function Excution with Storing it in a Variable
// let result = outer();
// result();

// * In Modren way
// outer()();

// ? Ex 2 :
// const QSpiders = () => {
//   let trinner = "Monty";
//   return () => {
//     let Subject = "Python";
//     return () => {
//       let daysToComplete = 90;
//       return () => {
//         console.log(
//           "Hi guys! myself " +
//             trinner +
//             " I teach " +
//             Subject +
//             " to tal time take to Comple " +
//             daysToComplete,
//         );
//       };
//     };
//   };
// };

// * Function Excution with Storing it in a Variable
// let higer1 = QSpiders();
// let higer2 = higer1();
// let higer3 = higer2();
// let higer4 = higer3();

// * In Modren way
// QSpiders()()()();

// ! It only looks like console.log is being returned because your terminal or browser
// ! console displays everything printed to the screen, while silently throwing away a return value unless you explicitly capture or print it.Like Storing it in a Variable.

// ! FUnction Carrying :
// * Its is the Process of transferring a function taking multiple argumets into
// * nested series of functions each taking single argument.

// ? Function taking multiple Arguments.
function add1(a, b, c) {
  return a + b + c;
}
add1(10, 20, 30);

// ? Nested series of function each taking single argumet.
let add2 = (a) => {
  return (b) => {
    return (c) => {
      return a + b + c;
    };
  };
};

// ? (Or) Simplefid
let add3 = (a) => (b) => (c) => a + b + c;

console.log(add2(10)(20)(30));
console.log(add3(10)(20)(30));

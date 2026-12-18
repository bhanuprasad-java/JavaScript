// ! DataTypes : are used to Specify the type of data Strored in a Varible.
// ! There are & typr in JavaScript

// ! 1. Primitive DataTypes : a single (or) a simple value.
// ? 1.Number : Number is used to store Nummarical Values in a Variable.

// let num1 = 10;
// let num2 = 20.5;
// let num3 = 500000;

// console.log(num1);
// console.log(typeof num1);
// console.log(num2);
// console.log(typeof num2);
// console.log(num3);
// console.log(typeof num3);

// ? 2.String : String are type of data that are written inside ingile (or) double quotes. and they are combination of charecters.

// let String1 = "Bhanu";
// let String2 = "D";
// let String3 = `v`;

// console.log(String1);
// console.log(typeof String1);
// console.log(String2);
// console.log(typeof String2);
// console.log(String3);
// console.log(typeof String3);

// ? 3.boolean : Used to Strore true or false values inside a Variable.

// let boolean1 = true;
// let boolean2 = false;

// console.log(boolean1);
// console.log(typeof boolean1);
// console.log(boolean2);
// console.log(typeof boolean2);

// ? 4.undefined : tha variable that doesn't contains any value or Absense of a Value in a variable.

// let name;

// console.log(name);
// console.log(typeof name);

// ? 5.null : Intentionally Absense of a Value in variable. and return type of the null is Object. when we assingn a variable value to null the  that variable becumes null.

// let name1 = null;

// console.log(name1);
// console.log(typeof name1);

// ? 6. BigInt : A large numarical Value ended with "small n" .

// let value = 43987593287596348706n;

// console.log(value);
// console.log(typeof value);

// ? 7.Symbol : used to give uniqueness to each value even if the values are same.

// let a = Symbol(100);
// let b = Symbol(100);

// console.log(a == b);
// console.log(typeof a);

// ! 2. Non-Primitive Datatypes : a mulipe (or) a complex value.

// ? 1. Array : resizable, zero-indexed ordered collections used to store multiple values of any data type under a single variable.

// let marks = [10, 20, 30, 40, 50, 60, 50.55];
// console.log(marks);
// console.log(typeof marks); // Object : Arrays are not Seperate primitive data types : they are specialized type of Object. thats why they retuen Object.

// let random = [10, "Monty", true]; // in Java Script Array can Strore Homoginious and HetroGenious Values.
// console.log(random);
// console.log(typeof random);

// ? 2. Object : object is a standalone, non-primitive data type used to store collections of related data and functionality as key-value pairs.

// let breakfast = {
//   name: "Dosha",
//   type: "Masala",
//   Prise: 40,
// };

// console.log(breakfast);
// console.log(typeof breakfast);

// ? 3. Function : it's a reusable block of code used to perform specific tasks. it will only run when it is called . the return type of functipn is function.

// function multiplication(a, b) {
//   console.log(a * b);
// }

// multiplication(10, 20);
// multiplication(4378, 651243234);
// console.log(typeof multiplication);

// ! Functions : Are Reusable Block of code used to perform Specific Task, whenever a Function needs to be Excuted we must call it.

// ! 1.FunctionDeclaration : it is the most Common or Traditional Way of Creating a Function.

// ? i) Normal Function : it is a Function declared or Craeted using Function Keyword and Specifing Function name.
// ? tehy dont Accept any Parameter or return any Value.

// EX 1 :

function greet() {
  console.log("Hello Guys (❁´◡`❁)");
}

greet();
greet();

// Ex2 :

function add() {
  a = 10;
  b = 20;
  console.log(a + b);
}

add();

// ? ii) Parametarised Function : it is a type of Function which accepts input From the user throuh parameters.

// * Argumets : are the values sent to the function.
// * Parameters : are the variables which stores the argumets.

// Ex 1 :

function findingPower(x, y) {
  console.log(x ** y);
}

findingPower(10, 2);
findingPower(5, 2);
findingPower(1, 2, 3); // Here when we pass more then the Parametrs then it will only accept the starting Argumets like 1,2 then ignore remaining like 3
findingPower(1); // The Other will be defult "Undefined" // NaN

// ? iii) Return Function : It is a Type Of Function Which sends A Value Back.
// ? Code After Return Keyword will not be Excuted.

// Ex 1:

function propose() {
  return "i Love You ❤️❤️";
}

propose(); // it will not print Anything .
console.log(propose()); // it will print "I Love You ❤️❤️"

// Ex 2 :
function sub(a, b) {
  return a - b;
  console.log(a ** b);
}

console.log(sub(4, 7)); // -3
console.log(sub(34, 4)); // 30

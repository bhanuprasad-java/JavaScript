// ! Closure : They are used to make values Accessible from Child function to parent when needed.
//* A closure is a function that remembers the variables from where it was created, even after that outer code has already finished running.

// TODO Example 1 :

console.log("Start");
function outer() {
  var a = 10;
  let b = 20;

  function inner() {
    const c = 30;
    console.log(a + b); //* now hear we need to acces te value from outer closer will help us to access that value.
  }
  inner();
}
outer();
console.log("End");

// TODO Example 2 :

console.log("Start");
function counter() {
  let count = 0;
  return function () {
    count++;
    console.log(count);
  };
}
const increment = counter();
increment();
increment();

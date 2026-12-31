// ! Higher Order Methods :
// * accepts callback function as an argumet.
// * they simplyfy the concept of loading.
// * widly used in modrean js and react applications.

//TODO  1.forEach(element, index, array) :
// * iterates upon the array elements and perform a specific operation.
// * it cannot return a value if returnd gives undefined.

let trainers = ["Monty", "Pavan", "Deva"];
// trainers.forEach((element, index, array) => {
//   console.log(element + " 💥");
//   console.log(element.toUpperCase());
//   console.log(element.length);
//   console.log(element[0]);
//   console.log(index);
//   console.log(array);
// });

// let forEachOutput = trainers.forEach((hero) => {
//   return `Namaste ${hero}`;
// });
// console.log(forEachOutput);

//TODO  2)map(fn(element,index,array))
//* itterates upon the array elements and perform a specific operartion.
//* it returns an array of transformed elements
trainers = ["Monty", "Pavan", "Deva"];
// trainers.map((element, index, array) => {
//   console.log(element + " 💥");
//   console.log(element.toUpperCase());
//   console.log(element.length);
//   console.log(element[0]);
//   console.log(index);
//   console.log(array);
// });

// let mapOutput = trainers.map((hero) => {
//   return `Namaste ${hero}`;
// });
// console.log(mapOutput);

//TODO  3.filter(elemet, index, array) :
// * returns all elemets in an Array if they Satisfy the Condition.
// * if non of them Satisfy the condition it will return the Empty Array.

let marks = [15, 55, 35, 95, 65];

let filterdMarks = marks.filter((value) => {
  return value > 50;
});

console.log(filterdMarks); // [55, 95, 65]

//TODO  4.find(elemet, index, array) :
// * return first elemet to satisfy the condition else returns undefined.

marks = [15, 55, 35, 95, 65];
//* Hear we are only taking one parametert (elemet) becuse all remining will be taken by defult.
//* we only need to specify if we want to change like index Should be Start form 1.
let findMarks = marks.find((value) => {
  return value > 50;
});
console.log(findMarks); // 55
//TODO  5.some(fn(element,index,array))
//* returns true if atleast one of the array element satisfy the condition
//* if none of the elements satisfy the condition it returns false.

let someOutput = marks.some((value) => {
  return value > 50;
});
console.log(someOutput); // true
//TODO  6.every(fn(element,index,array))
//* returns true if all of the array element satisfy the condition else false

let everyOutput = marks.every((value) => {
  return value > 50;
});
console.log(everyOutput); // false
//TODO  7)reduce(fn(accumulator,element,index,array),initialValue)
//* transforms entire array into a single value

// let numbers = [1, 2, 3, 4, 5]
// let output = numbers.reduce((sum,element,index,array) => {
//   return sum+=element
// },0)
// console.log(output)

//TODO  8)sort(compareFn)
//* arranges the array elements in ascending order
// ? Note :
//* a-b => Ascending Order
//* b-a => Descending Order
//* --> If compareFunction returns a negative value, 'a' comes before 'b'.
//* --> If compareFunction returns a positive value, 'b' comes before 'a'.
//* --> If compareFunction returns 0, positions remain unchanged.
marks = [15, 55, 35, 100, 65];
console.log(marks.sort((a, b) => a - b)); //[15,35,55,65,100]
console.log(marks.sort((a, b) => b - a)); //[100, 65, 55, 35, 15]

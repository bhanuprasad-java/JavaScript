// ! Arrays :
// * are Special objects used to store multiple values into single variable.
// * can store diffrent datatypes.
// * are mutable (once Created can be Changed )
// * are dynaminc in size ( no need to fix the length of an array)

// ! Creation on an Array

//TODO 1. Array Literal

let trainers = ["Pavan", "Monty", "Ajith", "Deva"];
console.log(trainers); // ["Pavan", "Monty", "Ajith", "Deva"]
console.log(typeof trainers); // object

//TODO 2.Array Constructor

let random = new Array("Hello", 19, true);
console.log(random); // ['Hello' , 19 , true]
console.log(typeof random); // object

//!Accessing the elements of an array
//* using indexing.
//* index values starts from zero.
//* if the index value is equal to length or greater than the length it returns undefined.
//* doesn't support negative indexing.

let breakfast = ["Dosa", "Idli", "Bonda", "Puri", "Vada"];
console.log(breakfast[0]); //Dosa
console.log(breakfast[3]); //Puri
console.log(breakfast[5]); //undefined
console.log(breakfast[-1]); //undefined

//!Length
//* is a property used to determine the total number of elements present in an array.

console.log(breakfast.length); //5
console.log(breakfast[breakfast.length - 1]); //Vada
console.log(breakfast[breakfast.length - 2]); //Puri

//!Mutable?
//*Once created can be changed.

let subjects = ["Html", "Css", "Js"];
console.log(subjects); // ["Html", "Css", "Js"]
subjects[1] = "Python";
console.log(subjects); // ['Html', 'Python', 'Js']

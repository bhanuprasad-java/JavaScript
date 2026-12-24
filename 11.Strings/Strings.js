// ! Strings :
// * Strings are Sequence of carectors used to represent textuval data.
// * are Enclosed in Single Quotes (''), Double Quotes (""), Back Ticks (``) .
// * are immutable ( after creation cnnot be Changed ).

// ! Ways Of Creating String :
//  ? 1.Using Single Quotes ('') :

let name = "Pavan";
console.log(name);
console.log(typeof name);

// ? 2.Using Double Quotes ("") :

let Subject = "Java";
console.log(Subject);
console.log(typeof Subject);

// ? 3.Using Backticks (``) :
// * ES6
// * Template Literals.
// * Supports interpolation using ${} and multiline String.
// * Interpolation means writing expressions inside String.

let duration = `90`;
console.log(duration);
console.log(typeof duration);

// * with interpolation we can directly write inside Backtick String using ${}.
console.log(`my name is ${name} i teach ${Subject} in ${duration} days.`);

// * we can alo Write the String in multiple line that is not possible in Single And Double Quote String.
console.log(`Hello
    my name
    is Bhanu.`);

// ! Strings are immutable :
// * once Created cannot be changed.

console.log("");
let school = "Sri Chaitanya";
console.log(school);
console.log(school[4]); // c
console.log((school[4] = "d")); // d
console.log(school); // * didnt chane the value C => d, Becuse it is immutable.
console.log("");

// TODO length :
// * it is a keyword used to findout the length of a Strig.
console.log(school.length); // 13
// TODO Accesing the Carecters of the Strig :
// * we can Acces the Charecter of a String by their index.
// * index values always Starts from 0.
// * if the index value is eual to ".length" or greater then ".length" then it will return undefined.
// * Spaces are also considerd data and will return it.

let restorent = "Krishnapatnam";

console.log(restorent[6]); // a
console.log(restorent[3]); // s

console.log();

// for (let i = 0; i < restorent.length; i++) {
//   console.log(restorent[i]);
// }

console.log();

// ! Methods Useful in String :
// ? 1.toLowerCase() :

let threater = "PvR";
console.log(threater.toLowerCase()); // pvr

// ? 2.toUpperCase() :

console.log(restorent.toUpperCase()); // KRISHNAPATNAM

console.log("");
// ? 3.at() :
// * used to access the index.
// * also Supports negitive indexes.
// * if the index is equal or greater then length then it will return undefined.

console.log(restorent.at(5)); // n
console.log(restorent.at(-1)); // m

// ? 4.trim() :
// * used to remove spaces from String at Start and End .
// * will not remove spaces from middele.

let space = "   hello         guys    ";
console.log(space);
console.log(space.trim());

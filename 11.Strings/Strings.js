// ! Strings :
// * Strings are Sequence of charectors used to represent textuval data.
// * are Enclosed in Single Quotes (''), Double Quotes (""), Back Ticks (``) .
// * are immutable ( after creation cnnot be Changed ).

// ! Ways Of Creating String :
//  ? 1.Using Single Quotes ('') :

// let name = "Pavan";
// console.log(name);
// console.log(typeof name);

// ? 2.Using Double Quotes ("") :

// let Subject = "Java";
// console.log(Subject);
// console.log(typeof Subject);

// ? 3.Using Backticks (``) :
// * ES6
// * Template Literals.
// * Supports interpolation using ${} and multiline String.
// * Interpolation means writing expressions inside String.

// let duration = `90`;
// console.log(duration);
// console.log(typeof duration);

// * with interpolation we can directly write inside Backtick String using ${}.
// console.log(`my name is ${name} i teach ${Subject} in ${duration} days.`);

// * we can alo Write the String in multiple line that is not possible in Single And Double Quote String.
// console.log(`Hello
//     my name
//     is Bhanu.`);

// ! Strings are immutable :
// * once Created cannot be changed.

// console.log("");
// let school = "Sri Chaitanya";
// console.log(school);
// console.log(school[4]); // c
// console.log((school[4] = "d")); // d
// console.log(school); // * didnt chane the value C => d, Becuse it is immutable.
// console.log("");

// TODO length :
// * it is a keyword used to findout the length of a Strig.
// console.log(school.length); // 13
// TODO Accesing the Carecters of the Strig :
// * we can Acces the Charecter of a String by their index.
// * index values always Starts from 0.
// * if the index value is eual to ".length" or greater then ".length" then it will return undefined.
// * Spaces are also considerd data and will return it.

// let restorent = "Krishnapatnam";

// console.log(restorent[6]); // a
// console.log(restorent[3]); // s

// console.log();

// for (let i = 0; i < restorent.length; i++) {
//   console.log(restorent[i]);
// }

// console.log();

// ! Methods Useful in String :
// ! 1.toLowerCase() :

// let threater = "PvR";
// console.log(threater.toLowerCase()); // pvr

// ? 2.toUpperCase() :

// console.log(restorent.toUpperCase()); // KRISHNAPATNAM

// console.log("");

// ! 3.at() :
// * used to access the index.
// * also Supports negitive indexes.
// * if the index is equal or greater then length then it will return undefined.

// console.log(restorent.at(5)); // n
// console.log(restorent.at(-1)); // m

// ! 4.trim() :
// * used to remove spaces from String at Start and End .
// * will not remove spaces from middele.

// let space = "   hello         guys    ";
// console.log(space);
// console.log(space.trim());

//!5)slice(startIndex,endIndex)
//* extract a portion of string.
//* startIndex is included where as endIndex is excluded.
//* extraction always takes from left to right side.
//* -ve Index values are accepted (considered from the end).
//* If startIndex is greater than endIndex it returns empty string.
//* doesnt effect original string.

// let icecream = "Chocolate Cone";
// console.log(icecream.slice(0, 5)) //Choco
// console.log(icecream.slice(3, 9)) //colate
// console.log(icecream.slice(1, 1)) //""
// console.log(icecream.slice(6)) //ate Cone // from 6th index to end of String.
// console.log(icecream.slice(-9, -1)) //late Con
// console.log(icecream.slice(-9, 10)) //late
// console.log(icecream.slice(5, 2)) //""
// console.log(icecream.slice(-100, 3)) //Cho
// console.log(icecream)

//!6)substring(startIndex,endIndex)
//* extract a portion of string.
//* startIndex is included where as endIndex is excluded.
//* extraction always takes from left to right side.
//* -ve Index values are converted to zero (0)
//* If startIndex is greater than endIndex it swaps the index.
//* doesnt effect original string.

// let mobile = "Radmi note 9";
// console.log(mobile.substring(0, 5)); //Radmi
// console.log(mobile.substring(3, 9)); //mi not
// console.log(mobile.substring(1, 1)); //""
// console.log(mobile.substring(6)); //note 9
// console.log(mobile.substring(-9, -1)); //""
// console.log(mobile.substring(-9, 10)); //Radmi note
// console.log(mobile.substring(5, 2)); //dmi
// console.log(mobile.substring(-100, 3)); //Rad
// console.log(mobile); //Radmi note 9

//!7)replace(oldString,newString)
//* replaces only the first occurence of old string with a new string
//* replaceAll() - replaces all the occurences of the old string with a new string.

// let something = "I LOVE MYSELF I LOVE MYSELF"
// console.log(something.replace("LOVE","HATE")) //I HATE MYSELF I LOVE MYSELF
// console.log(something.replaceAll("LOVE","HATE")) //I HATE MYSELF I HATE MYSELF

//!8)includes(searchString,startIndex)
//* checks weather the given substring is present in the original string or not
//* if present it returns true else returns false.
//* -ve index are converted to zero

// let subject = "Core Java";
// console.log(subject.includes("r")); //true
// console.log(subject.includes("z")); //false
// console.log(subject.includes("re", 2)); //true
// console.log(subject.includes("re", 3)); //false
// console.log(subject.includes("ava", -100)); //true

//!9)indexOf(searchString,startIndex)
//* returns the index of the first occurence of a string
//* if present it returns index else returns -1.
//* -ve index are converted to zero

// let subject = "Core Java";
// console.log(subject.indexOf("r")); //2
// console.log(subject.indexOf("z")); //-1
// console.log(subject.indexOf("re", 2)); //2
// console.log(subject.indexOf("re", 3)); //-1
// console.log(subject.indexOf("ava", -100)); //6
// console.log(subject.indexOf("a", 3)); //6
// console.log(subject.indexOf("a", 7)); //8

//!10)split(separator)
//* divides the string based on the separator and returns output in the form of array

// let iplTeams = "SRH RCB DC KKR";
// console.log(iplTeams.split(" ")); //["SRH","RCB","DC","KKR"]
// console.log(iplTeams.split("R")); //["S","H ","CB DC KK",""]

// ! 11) startsWith(Search value,start index) :
//* checks weather the given string starts with the search value or not
//* If it starts with the search value it returns true else returns false
//* negative index are treated as Zero.
//* default startIndex is considered as zero.
//* let str1 = "Good morning";

// console.log(str1.startsWith("G")); //true
// console.log(str1.startsWith("Good")); // true
// console.log(str1.startsWith("Food")); //false
// console.log(str1.startsWith("good")); //false
// console.log(str1.startsWith("Good", 2)); //false
// console.log(str1.startsWith("G", -100)); //true

// ! 12) endsWith(Search value, String length) :
//* checks weather the given string ends with the search value or not
//* If it ends with the search value it returns true else returns false
//* negative length are treated as Zero.
//* default length depends upon the string length

let str2 = "Dum Biryani";

console.log(str2.endsWith("ni")); //true
console.log(str2.endsWith("ri")); //false
console.log(str2.endsWith("ni", 14)); //true
console.log(str2.endsWith("ni", 13)); //false
console.log(str2.endsWith("ni", -100)); //false
console.log(str2.endsWith("", -100)); //true

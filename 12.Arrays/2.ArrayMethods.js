// ! Array Methods :
// * There are some built in methods present in array Object that makes Array Easy to Accessible.

//TODO  1.push() : Adds the Elemets to the end of an Array.
let beingLate = ["Bus", "Lift"];
// beingLate.push("Traffic", "Sleep");
// console.log(beingLate); //['Bus', 'Lift', 'Traffic', 'Sleep']

//TODO  2.pop() : Removes the Last Elemts form an Array.
// beingLate.pop();
// console.log(beingLate); // ['Bus', 'Lift', 'Traffic']

//TODO  3.unshift() : Adds Elemets to the Begining of an array.
// beingLate.unshift("Petrol", "punchar");
// console.log(beingLate); // ['Petrol', 'punchar', 'Bus', 'Lift', 'Traffic']

//TODO  4.shift() : Removes the first Elemet at the Begining of an arry.
// beingLate.shift();
// console.log(beingLate);  // ['punchar', 'Bus', 'Lift', 'Traffic']

//TODO  5.Array.isArray() :
// * Checks Whether given value is Array or not .
// * if its an array it will return true else false.

// console.log(Array.isArray(beingLate)); // true
// console.log(Array.isArray("Hello")); //false
// console.log(Array.isArray(["Hello"])); // true
// console.log(Array.isArray([])) //true

//TODO  6.toString() : Converts the Array in to String.

// console.log(beingLate.toString()); // Bus,Lift

//TODO  7.concat() : Addas Arrays to One new Array.
let java = ["Pavan", "Praveen", "Ajith"];
let python = ["Monty", "Deva", "Neeha"];

// console.log(java.concat(python)); // ['Pavan', 'Praveen', 'Ajith', 'Monty', 'Deva', 'Neeha']
// console.log(java.concat(python).concat("Ravi", "Rahul")); // ['Pavan', 'Praveen', 'Ajith', 'Monty', 'Deva', 'Neeha', 'Ravi', 'Rahul']

//TODO  8.join() :
// * Combines the Arrys Elemets based on the Seperators in Between.
// * o/p will be returnd in the Form of String.
let resonsForGettingSleepy = ["Boring", "Late", "AC"];
// console.log(resonsForGettingSleepy.join("😴")); // Boring😴Late😴AC
// console.log(resonsForGettingSleepy.join(" ")); // Boring Late AC
// console.log(resonsForGettingSleepy.join("🥱")); // Boring🥱Late🥱AC

//TODO  9.reverse() : Reverses the Array
// console.log(resonsForGettingSleepy.reverse()); // ['AC', 'Late', 'Boring']
// console.log(beingLate.reverse()); // ['Lift', 'Bus']

//TODO  10.includes( SerchElemet, StartIndex )
// * Checks Whether the SearchElemet is Present in the given original array or not.
// * returns true if it is present else false.
// * Supports negitive index.

let lunch = ["FriedRice", "WhiteRice", "Biryani", "CurdRice"];

// console.log(lunch.includes("Biryani")); // true
// console.log(lunch.includes("FriedRice")); // true
// console.log(lunch.includes("Biryani", 2)); // true
// console.log(lunch.includes("FriedRice", -3)); // false
// console.log(lunch.includes("Egg")); // flase

//TODO  11.indexOf( SerchElemet, StartIndex )
// * Returns the Index of the First Occurence of Search elemet from the Original Array.
// * if the elemet present returns the index else -1.
// * Supports the negitive index.

let distraction = ["Instagram", "call", "late", "girls", "call"];

// console.log(distraction.indexOf("Instagram")); // 0
// console.log(distraction.indexOf("call")); // 1
// console.log(distraction.indexOf("call", 2)); // 4
// console.log(distraction.indexOf("Instagram", -3)); // -1
// console.log(distraction.indexOf("Instagram", 2)); // -1

//TODO  12.slice(StartIndex, EndIndex) :
// * extracts a portion of an array and returns a new array.
// * startIndex is included where as endIndex is Excluded.
// * Supports negitive index.
// * if startIndex is greater then endIndex it will return Empty Array.
// * dosen't modify the original Array.

let lastDayOfYear = ["Drinking", "Sleep", "Dancing", "Cake", "Romming"];

// console.log(lastDayOfYear.slice(1, 4)); // ['Sleep', 'Dancing', 'Cake']
// console.log(lastDayOfYear.slice(2, 3)); // ['Dancing']
// console.log(lastDayOfYear.slice(-4, -1)); // ['Sleep', 'Dancing', 'Cake']
// console.log(lastDayOfYear.slice(-2, -4)); // []
// console.log(lastDayOfYear.slice(0, 0)); // []
// console.log(lastDayOfYear); // ['Drinking', 'Sleep', 'Dancing', 'Cake', 'Romming']

//TODO  13.splice() :
//* used to modify the elements of an array.
//* in simple words this method helps to add,update,delete the elements of an array
//* supports negative indexing.
//* splice method returns array of deleted elements
//* modifies original array

let newYear = ["Gym", "WakeupEarly"];

// ? ADD :
console.log(newYear.splice(1, 0, "EatHealthy", "StopDrinking")); //  [] becuse we didnt delete anything it will not return anything.
console.log(newYear); // ['Gym', 'EatHealthy', 'StopDrinking', 'WakeupEarly']

// ? Update
// newYear.splice(3, 1, "WakeUpLate")
// console.log(newYear) // ['Gym', 'EatHealthy', 'StopDrinking', 'WakeUpLate']

// ? Delete
// newYear.splice(1, 2)
// console.log(newYear) //['Gym', 'WakeUpLate']

// ? Negative Indexing
// newYear.splice(-2, 1, "LearnNewSkill", "EarnMoney")
// console.log(newYear) //['LearnNewSkill', 'EarnMoney', 'WakeUpLate']
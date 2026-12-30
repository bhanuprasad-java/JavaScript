// ! Higher Order Methods :
// * accepts callback function as an argumet.
// * they simplyfy the concept of loading.
// * widly used in modrean js and react applications.

//TODO  1.forEach(element, index, array) :
// * iterates upon the array elements and perform a specific operation.
// * it cannot return a value if returnd gives undefined.

let trainers = ["Monty", "Pavan", "Deva"];
trainers.forEach((element, index, array) => {
  console.log(element + " 💥");
  console.log(element.toUpperCase());
  console.log(element.length);
  console.log(element[0]);
  console.log(index);
  console.log(array);
});

let forEachOutput = trainers.forEach((hero) => {
  return `Namaste ${hero}`;
});
console.log(forEachOutput);

//TODO  2)map(fn(element,index,array))
//* itterates upon the array elements and perform a specific operartion.
//* it returns an array of transformed elements
trainers = ["Monty", "Pavan", "Deva"];
trainers.map((element, index, array) => {
  console.log(element + " 💥");
  console.log(element.toUpperCase());
  console.log(element.length);
  console.log(element[0]);
  console.log(index);
  console.log(array);
});

let mapOutput = trainers.map((hero) => {
  return `Namaste ${hero}`;
});
console.log(mapOutput);

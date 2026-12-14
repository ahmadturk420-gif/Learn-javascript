/*
Variable :
Containers for storing data values. In JavaScript, we use the var, let, and const keywords to declare variables.
*/
// let can be reassigned but cannot be redeclared in the same scope. const cannot be reassigned or redeclared. var can be redeclared and reassigned but has function scope.

let name = "John"; // Using let to declare a variable
const age = 30; // Using const to declare a constant variable
console.log(name); // Output: John
console.log(age); // Output: 30

let John = "javaScript"; // Using let to declare a variable
console.log(John); // Output: javaScript

// var can be redeclared and reassigned but has function scope.
var city = "New York"; // Using var to declare a variable
console.log(city); // Output: New York
var city = "Los Angeles"; // Redeclaring the variable
console.log(city); // Output: Los Angeles

// const constants cannot be reassigned or redeclared.
const country = "USA"; // Using const to declare a constant variable
console.log(country); // Output: USA
// country = "Canada"; // This will throw an error because constants cannot be reassigned
// Arrays
const fruits = ["apple", "banana", "orange"];
console.log(fruits[0]); // Output: "apple"
console.log(fruits.length); // Output: 3

// Adding elements to an array
fruits.push("grape");
console.log(fruits); // Output: ["apple", "banana", "orange", "grape"]

// Removing elements from an array
fruits.pop();
console.log(fruits); // Output: ["apple", "banana", "orange"]

// Iterating over an array
for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}

// Methods for arrays
// forEach method
fruits.forEach(function(fruit) {
    console.log(fruit);
});

// map method
const upperCaseFruits = fruits.map(function(fruit) {
    return fruit.toUpperCase();
});

console.log(upperCaseFruits); // Output: ["APPLE", "BANANA", "ORANGE"]

// filter method
const longFruits = fruits.filter(function(fruit) {
    return fruit.length > 5;
});
console.log(longFruits); // Output: ["banana", "orange"]
// operators.js 
let operators = {
  // Arithmetic Operators
  addition: function(a, b) {
    return a + b;
    },
    subtraction: function(a, b) {
    return a - b;
    },
    multiplication: function(a, b) {
    return a * b;
    },
    division: function(a, b) {
    if (b === 0) {
        throw new Error("Division by zero is not allowed.");
    }
    return a / b;
    }
}
const result1 = operators.addition(5, 3); // 8
const result2 = operators.subtraction(10, 4); // 6
const result3 = operators.multiplication(6, 7); // 42
const result4 = operators.division(20, 5); // 4

// Assignment Operators
let x = 10;
x += 5; // x is now 15
x -= 3; // x is now 12
x *= 2; // x is now 24
x /= 4; // x is now 6

// Comparison Operators
let a = 10;
let b = 20;
console.log(a == b); // false
console.log(a != b); // true
console.log(a > b); // false
console.log(a < b); // true
console.log(a >= b); // false
console.log(a <= b); // true

// Logical Operators
let isTrue = true;
let isFalse = false;
console.log(isTrue && isFalse); // false
console.log(isTrue || isFalse); // true
console.log(!isTrue); // false

// Ternary Operator
let age = 18;
let canVote = (age >= 18) ? "Yes, you can vote." : "No, you cannot vote.";
console.log(canVote); // Output: Yes, you can vote.



// Conditional statement
// Store a user's age in a variable
const age = 20;

// Check if the age is 18 or older
if (age >= 18) {
  // This block runs only when the condition above is true
  console.log("You are eligible to vote.");
}

// Now Check if else condition
if (age >= 18) {
    console.log("You are eligible to vote.");
} else {
    // This block runs only when the condition above is false
    console.log("You are not eligible to vote.");
}

// Now Check if else if condition
if (age < 13) {
    console.log("You are a child.");
} else if (age >= 13 && age < 20) {
    console.log("You are a teenager.");
} else {
    console.log("You are an adult.");
}

// Now Check switch case condition
const day = 3;
switch (day) {
    case 1:
        console.log("Today is Monday.");
        break;
    case 2:
        console.log("Today is Tuesday.");
        break;
    case 3:
        console.log("Today is Wednesday.");
        break;
    case 4:
        console.log("Today is Thursday.");
        break;
    case 5:
        console.log("Today is Friday.");
        break;
    case 6:
        console.log("Today is Saturday.");
        break;
    case 7:
        console.log("Today is Sunday.");
        break;
    default:
        console.log("Invalid day.");
}
// Function
// Defination : resuable block of code that can be called multiple times
// Function Declaration
function greet(name) {
    console.log("Hello, " + name + "!");
}

// Function Expression
const greetExpression = function(name) {
    console.log("Hello, " + name + "!");
};

// Arrow Function
const greetArrow = (name) => {
    console.log("Hello, " + name + "!");
};

// Calling the functions
greet("Alice");
greetExpression("Bob");
greetArrow("Charlie");

// Callback Function
function processUserInput(callback) {
    const name = "David";
    callback(name);
}

processUserInput((name) => {
    console.log("Processed user input for: " + name);
});

// Anonymous Function
setTimeout(function() {
    console.log("This message is displayed after 1 second");
}
, 1000);

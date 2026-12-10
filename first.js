// Synchronous programming is a programming paradigm where operations are performed one after another, and each operation must complete before the next one begins. In JavaScript, synchronous code is executed in a single thread, meaning that if one operation takes a long time to complete, it can block the execution of subsequent operations. This can lead to performance issues and a poor user experience, especially in web applications where responsiveness is crucial.
console.log("Starting synchronous operations...");
function greet(){
    console.log("Hello, welcome to synchronous programming!");
}
greet();

console.log("Ending synchronous operations...");

// Asynchronous programming is a key feature of JavaScript, allowing for non-blocking operations. One common way to achieve this is by using the setTimeout function, which allows you to delay the execution of a function by a specified amount of time. In this example, we will demonstrate how to use setTimeout to display a message after a delay while still allowing other code to run immediately.
// This is a simple JavaScript program that demonstrates the use of setTimeout to delay the execution of a function.
console.log("Hello World")
setTimeout(() => {
    console.log("This message is displayed after 2 seconds");
}, 2000);
console.log("This message is displayed immediately");

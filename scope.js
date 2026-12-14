// Scope
// Global scope
let globalVar = "I am global";
// Function scope
function myFunction() {
    let functionVar = "I am local to myFunction";
    console.log(globalVar);
    console.log(functionVar);
}
// Block scope
if (true) {
    let blockVar = "I am local to this block";
    console.log(blockVar);
}

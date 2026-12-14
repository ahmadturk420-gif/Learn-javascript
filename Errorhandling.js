// Error Handling
try {
    // Code that might throw an error
    throw new Error("Something went wrong");
} catch (error) {
    console.error(error.message); // Output: "Something went wrong"
} finally {
    // Code that will always execute
    console.log("Cleanup code");
}

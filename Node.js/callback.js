// A function that takes another function as an argument
function greet(name, callback) {
  console.log("Hello " + name);
  callback(); // calling the callback function
}

// Callback function
function sayGoodbye() {
  console.log("Goodbye!");
}

// Calling the main function with callback
greet("Saloni", sayGoodbye);

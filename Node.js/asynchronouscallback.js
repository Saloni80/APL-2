function processUserInput(callback) {
  let name = "Saloni";
  callback(name);
}

processUserInput(function(name) {
  console.log("Welcome, " + name + "!");
});

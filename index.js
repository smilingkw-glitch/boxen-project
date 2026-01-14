// Import the boxen module
const boxen = require("boxen");

// Define message and title
const message = "I am using my first external module!";
const title = "Hurray!!!";

// Classic Box (default style)
const classicBox = boxen(message, {
    title: title,
    padding: 1,
    margin: 1,
    borderStyle: "classic"
});

// SingleDouble Box (mixed single and double borders)
const singleDoubleBox = boxen(message, {
    title: title,
    padding: 1,
    margin: 1,
    borderStyle: "singleDouble"
});

// Round Box (rounded corners)
const roundBox = boxen(message, {
    title: title,
    padding: 1,
    margin: 1,
    borderStyle: "round"
});

// Print all boxes
console.log(classicBox);
console.log(singleDoubleBox);
console.log(roundBox);

// Bonus: Box with background color
const coloredBox = boxen(message, {
    title: title,
    padding: 1,
    margin: 1,
    borderStyle: "round",
    backgroundColor: "green",
    color: "white"
});

console.log(coloredBox);

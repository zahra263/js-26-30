// problem 1 // 
var number = prompt("Enter a positive integer:");
number = Number(number);

document.write("Number: " + number + "<br>");
document.write("Round off value: " + Math.round(number) + "<br>");
document.write("Floor value: " + Math.floor(number) + "<br>");
document.write("Ceil value: " + Math.ceil(number));

// problem 2 //
var number = prompt("Enter a negative floating point number:");

number = Number(number);


document.write("Number: " + number + "<br>");
document.write("Round off value: " + Math.round(number) + "<br>");
document.write("Floor value: " + Math.floor(number) + "<br>");
document.write("Ceil value: " + Math.ceil(number));

// problem 3 //
var number = prompt("Enter a number:");

var absoluteValue = Math.abs(number);

document.write("The absolute value of " + number + " is " + absoluteValue);

// problem 4 //
var dice = Math.floor(Math.random() * 6) + 1;

document.write("Random dice value: " + dice);
// problem 5 //
var toss = Math.floor(Math.random() * 2) + 1;

if (toss === 1) {
    document.write("Random coin value: Heads");
} else {
    document.write("Random coin value: Tails");
}
// problem 6 //
var randomNumber = Math.floor(Math.random() * 100) + 1;

document.write("Random number between 1 and 100: " + randomNumber);

// problem 7 //
var weight = prompt("Enter your weight:");
var parsedWeight = parseFloat(weight);

document.write("The weight of user is " + parsedWeight + " kilograms");

// problem 8 //
var secretNumber = Math.floor(Math.random() * 10) + 1;
var userNumber = +prompt("Enter a number between 1 and 10:");

if (userNumber === secretNumber) {
    alert("Congratulations! You guessed the secret number.");
} else {
    alert("Try again! Secret number was " + secretNumber);
}
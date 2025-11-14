/* START CODE UNDER THIS LINE */

// Pulse Check

//Q1 

// 1
if (10 <= 10) 


// 2
if (5 > 3)

// 3
if (5 > 10) {
} else {
}


// 4
if (2 < 3 && 7 > 10) {
}


// 5
if ("hello" === "hello") {
}

// Q2

// 1

true && true && false; // false

true || (true && false); // true

5 === 2 || 1 < 10; // true

(!false && true) || (!true && true); // true

//Q3

const legalAge = function (age) {
    return age >= 18;
};

legalAge(20); // => true
legalAge(18); // => true
legalAge(17); // => false

//Q4 
const isItMyName = function (name) {
    return name === "John";
};

// the following output depends on the assumption that your name is `John`
isItMyName("Mark"); // => false
isItMyName("Sarah"); // => false
isItMyName("John"); // => true

//Q5
const positiveOrNegative = function (number) {
    if (number > 0) {
    console.log (number + " is positive");
} else if (number < 0) {
    console.log (number + " is Negative");
} else {
    return number + " is neither positive nor negative";
}
};

positiveOrNegative(10); // => 10 is positive
positiveOrNegative(-10); // => -10 is negative
positiveOrNegative(0); // => 0 is neither positive nor negative
//question1

// var userName = window.prompt('What is your name?');
// var userAge = window.prompt('What is your age?');
// console.log('Hello ' + userName + '! ' + 'Your are ' + userAge + ' years old and you were born in ' + (2026 - userAge) + '.');

//question2

// var currency = window.prompt('Enter the amount in EGP')
// console.log(Number(currency/47.22) + ' in USD')
// console.log(Number(currency/54.35) + ' in EUR')
// console.log(Number(currency/61.95) + ' in GBP')

//question3

// var number = window.prompt('Enter a number')
// if (number%2==0) {
//     console.log('This is an even number')
// }
// else {
//     console.log('This is an odd number')
// }

//question4

// var hour = window.prompt('Enter the time now')
// if (hour>=0 && hour<=11) {
//     console.log('Good morning!')
// }
// else if (hour>=12 && hour<=17) {
//     console.log('Good afternoon!');
// }
// else {
//     console.log('Good evening!')
// }

//question5

// var score1 = Number(window.prompt('Enter score 1'))
// var score2 = Number(window.prompt('Enter score 2'))
// var score3 = Number(window.prompt('Enter score 3'))
// var average = (score1+score2+score3) / 2
// console.log(average)
// if (average>=50) {
//     console.log('You passed! Congrats!')
// }
// else {
//     console.log('You failed! Hard Luck next time!')
// }

//question6

// var num1 = Number(window.prompt('Enter first number'))
// var num2 = Number(window.prompt('Enter second number'))
// var operator = window.prompt('Enter your operator')
// var result = num1 + operator + num2
// if (operator === '+') {
//     console.log(num1 + num2)
// }
// else if (operator === '-') {
//     console.log(num1 - num2)
// }
// else if (operator === '*') {
//     console.log(num1 * num2)
// }
// else if (operator === '/') {
//     console.log(num1 / num2)
// }

//question7
// var number = Number(window.prompt('Enter a number'))
// for ( i=0; i<11; i++ ) {
//     console.log(number*i)
// }

//question8
// for ( i=0; i<11; i++ ) {
//     if (i%2===0) {
//         console.log(i)
//     }
// }

//question9
// var factorial = 1
// for ( i=1;i<6;i++ ) {
//     factorial = factorial * i
// }
// console.log(factorial)
// //or
// var factorial = 1
// for ( i=5;i>=1;i-- ) {
//     factorial = factorial * i
// }
// console.log(factorial)

//question10
// var i = 1
// while ( i*i<50 ) {
//     i++
// }
// console.log(i)

//question11

// var num1 = Number(window.prompt("Enter the first number"));
// var num2 = Number(window.prompt("Enter the second number"));
// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;
// console.log("First number:", num1);
// console.log("Second number:", num2);

//question12

// var age = Number(window.prompt("Enter your age"));
// var hasTicket = window.prompt("Do you have a ticket? (yes/no)");

// if (age >= 18 || hasTicket.toLowerCase() === "yes") {
//     console.log("You can enter the movie.");
// } else {
//     console.log("You cannot enter the movie.");
// }

//question13

// var num1 = Number(window.prompt("Enter first number"));
// var num2 = Number(window.prompt("Enter second number"));
// var num3 = Number(window.prompt("Enter third number"));

// if (num1 > num2) {
//     if (num1 > num3) {
//         console.log(num1 + " is the largest");
//     } else {
//         console.log(num3 + " is the largest");
//     }
// } else {
//     if (num2 > num3) {
//         console.log(num2 + " is the largest");
//     } else {
//         console.log(num3 + " is the largest");
//     }
// }

//question14

// var hours = Number(window.prompt("Enter hours worked"));
// var rate = Number(window.prompt("Enter hourly rate"));

// var salary;

// if (hours > 40) {
//     salary = (40 * rate) + ((hours - 40) * rate * 1.5);
// } else {
//     salary = hours * rate;
// }

// console.log("Total salary:", salary);

//question15

// var weight = Number(window.prompt("Enter your weight in kg"));
// var height = Number(window.prompt("Enter your height in meters"));
// var BMI = weight / (height * height);

// console.log("Your BMI is:", BMI);

// if (BMI < 18.5) {
//     console.log("Underweight");
// } 
// else if (BMI <= 24.9) {
//     console.log("Normal");
// }
// else if (BMI <= 29.9) {
//     console.log("Overweight");
// }
// else {
//     console.log("Obese");
// }

//question16

// var amount = Number(window.prompt("Enter purchase amount"));

// var tax = amount * 0.10;
// var discount = 0;

// if (amount > 100) {
//     discount = amount * 0.05;
// }

// var finalPrice = amount + tax - discount;

// console.log("Purchase amount:", amount);
// console.log("Tax:", tax);
// console.log("Discount:", discount);
// console.log("Final price:", finalPrice);

//question17

// var balance = 1000;

// var operation = Number(window.prompt(
//     "Choose operation:\n1: Balance\n2: Withdraw\n3: Deposit"
// ));

// var amount;

// if (operation === 1) {
//     console.log("Your balance is:", balance);
// }
// else if (operation === 2) {
//     amount = Number(window.prompt("Enter withdrawal amount"));

//     if (amount <= balance && amount > 0) {
//         balance = balance - amount;
//         console.log("Withdrawal successful!");
//         console.log("Remaining balance:", balance);
//     }
//     else {
//         console.log("Insufficient balance or invalid amount");
//     }
// }
// else if (operation === 3) {
//     amount = Number(window.prompt("Enter deposit amount"));

//     if (amount > 0) {
//         balance = balance + amount;
//         console.log("Deposit successful!");
//         console.log("New balance:", balance);
//     }
//     else {
//         console.log("Invalid amount");
//     }
// }
// else {
//     console.log("Invalid operation");
// }

//question18

// for (var i = 1; i <= 100; i++) {

//     if (i % 3 === 0 && i % 5 === 0) {
//         console.log("FizzBuzz");
//     }
//     else if (i % 3 === 0) {
//         console.log("Fizz");
//     }
//     else if (i % 5 === 0) {
//         console.log("Buzz");
//     }
//     else {
//         console.log(i);
//     }
// }

//question19

// for (var i = 1; i <= 5; i++) {
//     var stars = "";

//     for (var j = 1; j <= i; j++) {
//         stars += "* ";
//     }

//     console.log(stars);
// }

//question20

// var num = Number(window.prompt("Enter a number"));
// var sum = 0;

// while (num > 0) {
//     var digit = num % 10;
//     sum += digit;
//     num = Math.floor(num / 10);
// }

// console.log("Sum of digits:", sum);
// ==========================================
// 1. Personalized Greeting
// ==========================================

// const userName = prompt("Enter your name:");
// const age = Number(prompt("Enter your age:"));
// const currentYear = 2026;
// const birthYear = currentYear - age;
// console.log("Hello " + userName + "! You are " + age + " years old and you were born around " + birthYear);


// ==========================================
// 2. Currency Converter
// ==========================================

// const egp = Number(prompt("Enter amount in EGP:"));
// const usd = (egp / 47.22).toFixed(2);
// const eur = (egp / 54.35).toFixed(2);
// const gbp = (egp / 61.95).toFixed(2);
// console.log(`${egp} EGP = $${usd} USD, €${eur} EUR, £${gbp} GBP`);


// ==========================================
// 3. Even or Odd Checker
// ==========================================

// const num = Number(prompt("Enter a number:"));
// if (num % 2 === 0) {
//   console.log(num + " is an even number");
// } else {
//   console.log(num + " is an odd number");
// }


// ==========================================
// 4. Time of Day Greeting
// ==========================================

// const hour = 22;
// if (hour >= 0 && hour <= 11) {
//   console.log("Good morning!");
// } else if (hour >= 12 && hour <= 17) {
//   console.log("Good afternoon!");
// } else if (hour >= 18 && hour <= 23) {
//   console.log("Good evening!");
// } else {
//   console.log("Invalid hour");
// }


// ==========================================
// 5. Average Score Calculator
// ==========================================

// const score1 = Number(prompt("Enter first score:"));
// const score2 = Number(prompt("Enter second score:"));
// const score3 = Number(prompt("Enter third score:"));
// const average = (score1 + score2 + score3) / 3;
// let status;

// if (average >= 50) {
//   status = "Pass";
// } else {
//   status = "Fail";
// }
// console.log(`Average: ${average.toFixed(2)}, Status: ${status}`);


// ==========================================
// 6. Simple Calculator
// ==========================================

// const num1 = Number(prompt("Enter first number:"));
// const num2 = Number(prompt("Enter second number:"));
// const operator = prompt("Enter operator (+, -, *, /):");
// let result;

// switch (operator) {
//   case "+":
//     result = num1 + num2;
//     console.log(`${num1} + ${num2} = ${result}`);
//     break;
//   case "-":
//     result = num1 - num2;
//     console.log(`${num1} - ${num2} = ${result}`);
//     break;
//   case "*":
//     result = num1 * num2;
//     console.log(`${num1} * ${num2} = ${result}`);
//     break;
//   case "/":
//     if (num2 !== 0) {
//       result = num1 / num2;
//       console.log(`${num1} / ${num2} = ${result}`);
//     } else {
//       console.log("Cannot divide by zero");
//     }
//     break;
//   default:
//     console.log("Invalid operator");
// }


// ==========================================
// 7. Multiplication Table
// ==========================================

// const num = Number(prompt("Enter a number:"));
// for (let i = 1; i <= 10; i++) {
//   console.log(`${num} x ${i} = ${num * i}`);
// }


// ==========================================
// 8. Even Numbers Printer
// ==========================================

// for (let i = 2; i <= 10; i += 2) {
//   console.log(i);
// }


// ==========================================
// 9. Factorial Calculator
// ==========================================

// let factorial = 1;
// for (let i = 5; i >= 1; i--) {
//   factorial *= i;
// }
// console.log(factorial);


// ==========================================
// 10. Smallest Integer Finder
// ==========================================

// let n = 1;
// while (n * n <= 50) {
//   n++;
// }
// console.log(n);


// ==========================================
// 11. Value Swapper
// ==========================================

// let num1 = Number(prompt("Enter first number:"));
// let num2 = Number(prompt("Enter second number:"));

// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;

// console.log(`After Swapping: num1=${num1}, num2=${num2}`);


// ==========================================
// 12. Movie Access Checker
// ==========================================

// const age = Number(prompt("Enter your age:"));
// const ticketInput = prompt("Do you have a ticket? (yes/no):");
// const hasTicket = Boolean(ticketInput && ticketInput.toLowerCase() === "yes");
// let accessGranted = false;

// if (age >= 18 || hasTicket) {
//   accessGranted = true;
// }
// console.log("Access granted: " + accessGranted);


// ==========================================
// 13. Largest Number Finder
// ==========================================

// const a = Number(prompt("Enter first number (a):"));
// const b = Number(prompt("Enter second number (b):"));
// const c = Number(prompt("Enter third number (c):"));
// let largest;

// if (a >= b) {
//   if (a >= c) {
//     largest = a;
//   } else {
//     largest = c;
//   }
// } else {
//   if (b >= c) {
//     largest = b;
//   } else {
//     largest = c;
//   }
// }
// console.log("Largest number is: " + largest);


// ==========================================
// 14. Salary Calculator
// ==========================================

// const hours = Number(prompt("Enter hours worked:"));
// const rate = Number(prompt("Enter hourly rate:"));
// let regularPay = 0;
// let overtimePay = 0;

// if (hours > 40) {
//   regularPay = 40 * rate;
//   overtimePay = (hours - 40) * rate * 1.5;
// } else {
//   regularPay = hours * rate;
//   overtimePay = 0;
// }

// const totalSalary = regularPay + overtimePay;
// console.log(`Regular: $${regularPay}, Overtime: $${overtimePay}, Total: $${totalSalary}`);


// ==========================================
// 15. BMI Calculator
// ==========================================

// const weight = Number(prompt("Enter weight in kg:"));
// const height = Number(prompt("Enter height in meters:"));
// const bmi = weight / (height * height);
// let category;

// if (bmi < 18.5) {
//   category = "Underweight";
// } else if (bmi < 25) {
//   category = "Normal weight";
// } else if (bmi < 30) {
//   category = "Overweight";
// } else {
//   category = "Obese";
// }

// console.log(`BMI: ${bmi.toFixed(2)} - ${category}`);


// ==========================================
// 16. Shopping Cart Total
// ==========================================

// const amount = Number(prompt("Enter purchase amount:"));
// const tax = amount * 0.10;
// let discount = 0;

// if (amount > 100) {
//   discount = amount * 0.05;
// }

// const finalPrice = amount + tax - discount;
// console.log(`Subtotal: $${amount}, Tax: $${tax}, Discount: $${discount}, Final: $${finalPrice}`);


// ==========================================
// 17. ATM Simulator
// ==========================================

// let currentBalance = 500;
// const operation = prompt("Choose operation (1: Balance, 2: Withdraw, 3: Deposit):");

// switch (operation) {
//   case "1":
//     console.log(`Your balance is: $${currentBalance}`);
//     break;
//   case "2":
//     const withdrawAmount = Number(prompt("Enter amount to withdraw:"));
//     if (withdrawAmount <= currentBalance) {
//       currentBalance -= withdrawAmount;
//       console.log(`Withdrew $${withdrawAmount}. New balance: $${currentBalance}`);
//     } else {
//       console.log("Insufficient balance");
//     }
//     break;
//   case "3":
//     const depositAmount = Number(prompt("Enter amount to deposit:"));
//     currentBalance += depositAmount;
//     console.log(`Deposited $${depositAmount}. New balance: $${currentBalance}`);
//     break;
//   default:
//     console.log("Invalid operation");
// }


// ==========================================
// 18. FizzBuzz
// ==========================================

// for (let i = 1; i <= 100; i++) {
//   if (i % 3 === 0 && i % 5 === 0) {
//     console.log("FizzBuzz");
//   } else if (i % 3 === 0) {
//     console.log("Fizz");
//   } else if (i % 5 === 0) {
//     console.log("Buzz");
//   } else {
//     console.log(i);
//   }
// }


// ==========================================
// 19. Star Pattern Printer
// ==========================================

// const rows = Number(prompt("Enter number of rows:"));
// for (let i = 1; i <= rows; i++) {
//   let stars = " ";
//   for (let j = 1; j <= i; j++) {
//     stars += "*";
//   }
//   console.log(stars);
// }


// ==========================================
// 20. Sum of Digits
// ==========================================

// const numStr = prompt("Enter a number:");
// let sum = 0;

// for (let i = 0; i < numStr.length; i++) {
//   sum += Number(numStr[i]);
// }

// console.log("Sum of digits: " + sum);
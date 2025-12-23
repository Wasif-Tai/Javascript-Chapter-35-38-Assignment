// // Question 1 & It's Answer
// function currentDate() {
//     const now = new Date();
//     console.log(now);
// }

// // Question 2 & It's Answer
// function greetUser(firstName, lastName) {
//     let fullName = firstName + " " + lastName;
//     return "Hello, " + fullName + "! Welcome.";
// }

// // Question 3 & It's Answer
// function addNumbers(num1, num2) {
//     return num1 + num2;
// }

// // Question 4 & It's Answer
// function calculator(num1, num2, operator) {
//     switch (operator) {
//         case '+':
//         return num1 + num2;
//         case '-':
//          return num1 - num2;
//         case '*':
//          return num1 * num2;
//         case '/':
//          return num1 / num2;
//         case '%':
//             return num1 % num2;
//         default:
//             return "Invalid operator";
//     }

// Question 5 & It's Answer
// function squareNumber(num) {
//     return num * num;
// }

// Question 6 & It's Answer
// function factorial(num) {
//     if (num === 0 || num === 1) {
//         return 1;
//     } else {
//         return num * factorial(num - 1);
//     }
// }

// Question 7 & It's Answer
// function countNumbers(start, end) {
//     for (let i = start; i <= end; i++) {
//         console.log(i);
//     }
// }

// Question 8 & It's Answer
// function calculateHypotenuse(base, perpendicular) {
//     function calculateSquare(num) {
//         return num * num;
//     }
//     const baseSquare = calculateSquare(base);
//     const perpendicularSquare = calculateSquare(perpendicular);
//     return Math.sqrt(baseSquare + perpendicularSquare);
// }

// Question 9 & It's Answer
// function calculateArea(width, height) {
//     return width * height;
// }

// Question 10 & It's Answer
// function isPalindrome(str) {
//     const reversedStr = str.split('').reverse().join('');
//     return str === reversedStr;
// }

// Q1uestion 11 & It's Answer
// function convertToTitleCase(str) {
//     const words = str.toLowerCase().split(' ');
//     for (let i = 0; i < words.length; i++) {
//         words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
//     }
//     return words.join(' ');
// }

// Q1uestion 12 & It's Answer
// function findLongestWord(str) {
//     const words = str.split(' ');
//     let longestWord = "";
//     for (let word of words) {

//         if (word.length > longestWord.length) {
//             longestWord = word;
//         }
//     }
//     return longestWord;
// }

// Q1uestion 13 & It's Answer
// function countOccurrences(str, char) {
//     let count = 0;
//     for (let i = 0; i < str.length; i++) {
//         if (str.charAt(i) === char) {
//             count++;
//         }
//     }
//     return count;
// }

// Q1uestion 14 & It's Answer
// function calcCircumference(radius) {
//     return 2 * Math.PI * radius;
// }
// function calcArea(radius) {
//     return Math.PI * radius * radius;
// }

// Assignment is completed and ends here.

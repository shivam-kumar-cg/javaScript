// // PART I: FOR LOOP

// //1
// let temperatures = [28, 32, 25, 40, 18, 35];
// let count = 0;
// for (let i = 0; i < temperatures.length; i++) {
//     if (temperatures[i] > 30) count++;
// }
// console.log(count);


// //2
// let num = 4729, sum = 0;
// for (; num > 0; num = Math.floor(num / 10)) {
//     sum += num % 10;
// }
// console.log(sum);


// //3
// for (let i = 1; i <= 100; i++) {
//     if (i % 3 === 0 && i % 5 === 0 && i % 7 !== 0)
//         console.log(i);
// }


// //4
// let str = "JavaScript", result = "";
// for (let i = 0; i < str.length; i++) {
//     if (!"aeiouAEIOU".includes(str[i]))
//         result += str[i];
// }
// console.log(result);


// //5
// let arr = [10, 25, 8, 40, 30];
// let largest = -Infinity, second = -Infinity;
// for (let i = 0; i < arr.length; i++) {
//     if (arr[i] > largest) {
//         second = largest;
//         largest = arr[i];
//     } else if (arr[i] > second && arr[i] < largest) {
//         second = arr[i];
//     }
// }
// console.log(second);


// //6
// let n = 28, total = 0;
// for (let i = 1; i < n; i++) {
//     if (n % i === 0) total += i;
// }
// console.log(total === n ? "Perfect Number" : "Not Perfect");


// //7
// let value = 1;
// for (let i = 1; i <= 8; i++) {
//     console.log(value);
//     value *= 2;
// }


// //8
// let a = 0, b = 1;
// for (let i = 1; i <= 20; i++) {
//     console.log(a);
//     let c = a + b;
//     a = b;
//     b = c;
// }


// //9
// let scores = [45, 78, 90, 32, 56, 88];
// let sumScores = 0;
// for (let i = 0; i < scores.length; i++)
//     sumScores += scores[i];
// let avg = sumScores / scores.length;
// let above = 0;
// for (let i = 0; i < scores.length; i++) {
//     if (scores[i] > avg) above++;
// }
// console.log("Average:", avg, "Above average:", above);


// //10
// let decimal = 13, binary = "";
// if (decimal === 0) binary = "0";
// for (; decimal > 0; decimal = Math.floor(decimal / 2)) {
//     binary = (decimal % 2) + binary;
// }
// console.log(binary);


// // PART I-a: BREAK

// //1
// let numbers = [2, 5, 7, 9, 7];
// for (let i = 0; i < numbers.length; i++) {
//     if (numbers[i] === 7) {
//         console.log(i);
//         break;
//     }
// }


// //2
// let correctPassword = "abc123";
// let attempts = ["wrong", "1234", "hello", "abc123", "test"];
// let granted = false;
// for (let i = 0; i < 5; i++) {
//     if (attempts[i] === correctPassword) {
//         console.log("Access granted");
//         granted = true;
//         break;
//     }
// }
// if (!granted) console.log("Account locked");


// //3
// let sum1 = 0, last = 0;
// for (let i = 1; ; i++) {
//     sum1 += i;
//     if (sum1 > 100) {
//         last = i;
//         console.log("Last number added:", last);
//         break;
//     }
// }


// //4
// let names = ["Amit", "Ravi", "Sita", "Sam", "John"];
// for (let i = 0; i < names.length; i++) {
//     if (names[i][0].toUpperCase() === "S") {
//         console.log(names[i]);
//         break;
//     }
// }


// //5
// for (let i = 1; i <= 50; i++) {
//     let root = Math.sqrt(i);
//     if (Number.isInteger(root) && i > 20) break;
//     console.log(i);
// }


// // PART I-b: CONTINUE

// //1
// for (let i = 1; i <= 30; i++) {
//     if (i % 4 === 0) continue;
//     console.log(i);
// }


// //2
// let mixed = [5, -3, 8, -2, 10, -7], positiveSum = 0;
// for (let i = 0; i < mixed.length; i++) {
//     if (mixed[i] <= 0) continue;
//     positiveSum += mixed[i];
// }
// console.log(positiveSum);


// //3
// let hello = "Hello World";
// for (let i = 0; i < hello.length; i++) {
//     if (hello[i] === " ") continue;
//     console.log(hello[i]);
// }


// //4
// for (let i = 1; i <= 12; i++) {
//     let product = 6 * i;
//     if (product % 5 === 0) continue;
//     console.log("6 x", i, "=", product);
// }


// //5
// let ages = [12, 18, 25, 15, 30, 17, 22];
// for (let i = 0; i < ages.length; i++) {
//     if (ages[i] < 18) continue;
//     console.log(ages[i]);
// }


// // PART I-c: REVERSE FOR LOOP

// //1
// for (let i = 50; i >= 1; i--) {
//     if (i % 3 === 0 && i % 9 !== 0)
//         console.log(i);
// }


// //2
// let arr2 = [12, 45, 7, 23, 56, 89, 34];
// let largestBelow50 = -Infinity;
// for (let i = arr2.length - 1; i >= 0; i--) {
//     if (arr2[i] < 50 && arr2[i] > largestBelow50)
//         largestBelow50 = arr2[i];
// }
// console.log(largestBelow50);


// //3
// let num2 = 4729, productOdd = 1;
// for (; num2 > 0; num2 = Math.floor(num2 / 10)) {
//     let digit = num2 % 10;
//     if (digit % 2 !== 0) productOdd *= digit;
// }
// console.log(productOdd);


// //4
// let word = "Programming", consonants = "";
// for (let i = word.length - 1; i >= 0; i--) {
//     if (!"aeiouAEIOU".includes(word[i]))
//         consonants += word[i];
// }
// console.log(consonants);


// //5
// let fib = [0, 1];
// for (let i = 2; i < 15; i++)
//     fib[i] = fib[i - 1] + fib[i - 2];
// for (let i = 14; i >= 0; i--)
//     console.log(fib[i]);


// //6
// let palindromeNum = 12321, original = palindromeNum;
// let reversed = 0;
// for (; palindromeNum > 0; palindromeNum = Math.floor(palindromeNum / 10)) {
//     reversed = reversed * 10 + palindromeNum % 10;
// }
// console.log(original === reversed ? "Palindrome" : "Not Palindrome");


// //7
// let temps = [32, 28, 41, 19, 35, 27, 38];
// let coldCount = 0;
// for (let i = temps.length - 1; i >= 0; i--) {
//     if (temps[i] < 30) coldCount++;
// }
// console.log(coldCount);


// //8
// let dec = 13, bin = "";
// if (dec === 0) bin = "0";
// for (; dec > 0; dec = Math.floor(dec / 2))
//     bin += dec % 2;
// console.log(bin);


// //9
// let marks = [90, 85, 70, 95, 60, 88, 75];
// for (let i = marks.length - 1; i >= 0; i--) {
//     if (marks[i] > 80) {
//         console.log("Score:", marks[i], "Index:", i);
//         break;
//     }
// }


// //10
// for (let i = 40; i >= 1; i--) {
//     let root = Math.sqrt(i);
//     if (Number.isInteger(root)) continue;
//     console.log(i);
// }


// // PART I-d: NESTED FOR LOOP

// //1
// let number = 1;
// for (let i = 1; i <= 4; i++) {
//     let line = "";
//     for (let j = 1; j <= i; j++)
//         line += number++ + " ";
//     console.log(line.trim());
// }


// //2
// for (let i = 1; i <= 5; i++) {
//     let line = "";
//     for (let j = 0; j < i; j++)
//         line += String.fromCharCode(65 + j) + " ";
//     console.log(line.trim());
// }


// //3
// for (let i = 1; i <= 5; i++) {
//     let line = "";
//     for (let j = 1; j <= i; j++) {
//         if (i === 5 || j === 1 || j === i)
//             line += "* ";
//         else
//             line += "  ";
//     }
//     console.log(line.trimEnd());
// }


// //4
// for (let i = 5; i >= 1; i--) {
//     let line = "";
//     for (let j = 1; j <= i; j++) line += "*";
//     console.log(line);
// }


// //5
// for (let i = 5; i >= 1; i--) {
//     let line = "";
//     for (let j = 1; j <= i; j++) line += i + " ";
//     console.log(line.trim());
// }


// //6
// for (let i = 5; i >= 1; i--) {
//     let line = "";
//     for (let j = 1; j <= i; j++) line += j + " ";
//     console.log(line.trim());
// }


// //7
// let counter = 15;
// for (let i = 5; i >= 1; i--) {
//     let line = "";
//     for (let j = 1; j <= i; j++)
//         line += String(counter--).padStart(2, " ") + " ";
//     console.log(line.trimEnd());
// }


// //8
// for (let i = 5; i >= 1; i--) {
//     let line = "";
//     for (let j = 1; j <= i; j++) {
//         if (i === 5 || j === 1 || j === i)
//             line += "* ";
//         else
//             line += "  ";
//     }
//     console.log(line.trimEnd());
// }


// //9
// for (let i = 1; i <= 5; i++) {
//     let line = "";
//     for (let j = 1; j <= 5; j++) {
//         if (i === j) line += "  ";
//         else line += "* ";
//     }
//     console.log(line);
// }


// //10
// for (let i = 1; i <= 5; i++) {
//     let line = "";
//     for (let j = 1; j <= 10; j++) {
//         let p = i * j;
//         if (p % 2 === 0) line += p + " ";
//     }
//     console.log(i + " table: " + line.trim());
// }


// //11
// let n1 = 5;
// for (let i = 0; i < n1; i++) {
//     let line = "";
//     for (let j = 0; j < n1; j++)
//         line += Math.abs(i - j) + " ";
//     console.log(line.trim());
// }


// //12
// for (let i = 1; i < 10; i++) {
//     for (let j = i + 1; j <= 10; j++) {
//         let s = i + j;
//         let root = Math.sqrt(s);
//         if (Number.isInteger(root))
//             console.log("(" + i + ", " + j + ")");
//     }
// }


// //13
// let n2 = 5;
// for (let i = 1; i <= n2; i++) {
//     let line = " ".repeat(n2 - i);
//     for (let j = 1; j <= i; j++) line += j;
//     for (let j = i - 1; j >= 1; j--) line += j;
//     console.log(line);
// }
// for (let i = n2 - 1; i >= 1; i--) {
//     let line = " ".repeat(n2 - i);
//     for (let j = 1; j <= i; j++) line += j;
//     for (let j = i - 1; j >= 1; j--) line += j;
//     console.log(line);
// }


// //14
// let size = 6;
// let matrix = [];
// for (let i = 0; i < size; i++) {
//     matrix[i] = [];
//     for (let j = 0; j < size; j++) matrix[i][j] = 0;
// }
// let top = 0, bottom = size - 1, left = 0, right = size - 1;
// let val = 1;
// while (top <= bottom && left <= right) {
//     for (let j = left; j <= right; j++) matrix[top][j] = val++;
//     top++;
//     for (let i = top; i <= bottom; i++) matrix[i][right] = val++;
//     right--;
//     for (let j = right; j >= left && top <= bottom; j--)
//         matrix[bottom][j] = val++;
//     bottom--;
//     for (let i = bottom; i >= top && left <= right; i--)
//         matrix[i][left] = val++;
//     left++;
// }
// for (let i = 0; i < size; i++) {
//     let line = "";
//     for (let j = 0; j < size; j++)
//         line += String(matrix[i][j]).padStart(2, " ") + " ";
//     console.log(line);
// }


// //15 - PASCAL'S TRIANGLE (8 ROWS)
// let rows = 8;
// for (let i = 0; i < rows; i++) {
//     let line = " ".repeat(rows - i);
//     let coefficient = 1;
//     for (let j = 0; j <= i; j++) {
//         line += coefficient + " ";
//         coefficient = coefficient * (i - j) / (j + 1);
//     }
//     console.log(line);
// }


// //16
// let rowCount = 5, colCount = 6;
// for (let i = 1; i <= rowCount; i++) {
//     let line = "";
//     for (let j = 1; j <= colCount; j++) {
//         let cell;
//         if ((i + j) % 3 === 0) cell = 2;
//         else if (i === 1 || i === rowCount ||
//                  j === 1 || j === colCount) cell = 1;
//         else cell = 0;
//         line += cell + " ";
//     }
//     console.log(line.trim());
// }
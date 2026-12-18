// // ==================== A] IF STATEMENT ====================

// //1
// let num = 10;
// if (num % 5 === 0) console.log("Divisible by 5");

// //2
// let age = 65;
// if (age >= 60) console.log("Senior Citizen");

// //3
// let n = 150;
// if (n > 100) console.log("Big Number");

// //4
// let temperature = 5;
// if (temperature < 10) console.log("Very Cold");

// //5
// let marks = 100;
// if (marks === 100) console.log("Perfect Score");

// //6
// let number = -5;
// if (number < 0) console.log("Negative Number");

// //7
// let input = "";
// if (input === "") console.log("No input provided");

// //8
// let year = 1900;
// if (year % 100 === 0) console.log("Century Year");

// //9
// let value = 8;
// if (value > 0 && value % 2 === 0) console.log("Positive Even Number");

// //10
// let score = 75;
// if (score >= 35 && score <= 100) console.log("Valid Marks");


// // ==================== B] IF ELSE ====================

// //1
// let n1 = 7;
// if (n1 % 2 === 0) console.log("Even");
// else console.log("Odd");

// //2
// let age1 = 20;
// if (age1 >= 18) console.log("Eligible");
// else console.log("Not Eligible");

// //3
// let n2 = -4;
// if (n2 >= 0) console.log("Positive");
// else console.log("Negative");

// //4
// let marks1 = 40;
// if (marks1 >= 35) console.log("Passed");
// else console.log("Failed");

// //5
// let ch = "A";
// if (ch >= "A" && ch <= "Z") console.log("Uppercase");
// else console.log("Not Uppercase");

// //6
// let n3 = 10;
// if (n3 % 3 === 0) console.log("Divisible by 3");
// else console.log("Not Divisible by 3");

// //7
// let password = "admin123";
// if (password === "admin123") console.log("Login Successful");
// else console.log("Incorrect Password");

// //8
// let year1 = 2024;
// if (year1 % 4 === 0) console.log("Leap Year");
// else console.log("Not a Leap Year");

// //9
// let a = 20, b = 15;
// if (a > b) console.log(a);
// else console.log(b);

// //10
// let n4 = 0;
// if (n4 > 0) console.log("Positive");
// else if (n4 < 0) console.log("Negative");
// else console.log("Zero");


// // ==================== C] ELSE IF ====================

// //1
// let month = 4;
// if ([12, 1, 2].includes(month)) console.log("Winter");
// else if (month >= 3 && month <= 5) console.log("Summer");
// else if (month >= 6 && month <= 8) console.log("Monsoon");
// else if (month >= 9 && month <= 11) console.log("Autumn");
// else console.log("Invalid Month");

// //2
// let income = 500000, tax;
// if (income < 300000) tax = 0;
// else if (income <= 700000) tax = income * 0.05;
// else if (income <= 1000000) tax = income * 0.10;
// else tax = income * 0.15;
// console.log("Tax:", tax);

// //3
// let marks2 = 85;
// if (marks2 >= 90) console.log("Outstanding");
// else if (marks2 >= 70) console.log("Good");
// else if (marks2 >= 40) console.log("Average");
// else console.log("Needs Improvement");

// //4
// let speed = 60;
// if (speed < 40) console.log("Slow");
// else if (speed <= 80) console.log("Normal");
// else console.log("Fast");

// //5
// let height = 165;
// if (height < 150) console.log("Short");
// else if (height <= 170) console.log("Average");
// else console.log("Tall");

// //6
// let day = 6;
// if (day >= 1 && day <= 5) console.log("Weekday");
// else if (day <= 7 && day >= 6) console.log("Weekend");
// else console.log("Invalid Day");

// //7
// let units = 100, bill;
// if (units <= 50) bill = units * 2;
// else if (units <= 150) bill = units * 4;
// else bill = units * 6;
// console.log("Bill: ₹" + bill);

// //8
// let attendance = 80;
// if (attendance >= 90) console.log("Excellent");
// else if (attendance >= 75) console.log("Good");
// else if (attendance >= 50) console.log("Satisfactory");
// else console.log("Poor");

// //9
// let x = 75, y = 90, z = 80;
// if (x >= y && x >= z) console.log(x);
// else if (y >= x && y >= z) console.log(y);
// else console.log(z);

// //10
// let n5 = -7;
// if (n5 === 0) console.log("Zero");
// else if (n5 > 0 && n5 % 2 === 0) console.log("Positive Even");
// else if (n5 > 0) console.log("Positive Odd");
// else if (n5 % 2 === 0) console.log("Negative Even");
// else console.log("Negative Odd");


// // ==================== D] NESTED IF ====================

// //1
// let n6 = 15;
// if (n6 > 10) {
//   if (n6 % 3 === 0) console.log("Divisible by 3");
//   else console.log("Not Divisible by 3");
// }

// //2
// let age2 = 20, voterID = true;
// if (age2 >= 18) {
//   if (voterID) console.log("Can Vote");
// }

// //3
// let marks3 = 85;
// if (marks3 >= 40) {
//   console.log("Passed");
//   if (marks3 >= 80) console.log("Passed with Distinction");
// }

// //4
// let pin = 1234, balance = 5000, amount = 2000;
// if (pin === 1234) {
//   if (balance >= amount) console.log("Withdrawal Successful");
//   else console.log("Insufficient Balance");
// } else console.log("Incorrect PIN");

// //5
// let year2 = 2000;
// if (year2 % 4 === 0) {
//   if (year2 % 100 === 0) {
//     if (year2 % 400 === 0) console.log("Leap Year");
//     else console.log("Not a Leap Year");
//   } else console.log("Leap Year");
// } else console.log("Not a Leap Year");

// //6
// let email = "student123@gmail.com";
// if (email.includes("@")) {
//   if (email.endsWith(".com")) {
//     if (email.length > 10) console.log("Valid Email");
//   }
// }

// //7
// let total = 2000, premium = true, finalAmount;
// if (total >= 1000) {
//   if (premium) finalAmount = total * 0.80;
//   else finalAmount = total * 0.90;
// } else finalAmount = total;
// console.log("Final Amount: ₹" + finalAmount);

// //8
// let n7 = 12;
// if (n7 > 0) {
//   if (n7 % 2 === 0) {
//     if (n7 % 4 === 0) console.log("Positive Even and Divisible by 4");
//   }
// }

// //9
// let age3 = 25, degree = true, experience = 3;
// if (age3 >= 21 && age3 <= 30) {
//   if (degree) {
//     if (experience >= 2) console.log("Eligible for Interview");
//   }
// }

// //10
// let present = true, internal = 35, external = 40;
// if (present) {
//   if (internal >= 30) {
//     if (external >= 35) console.log("Eligible for Final Exam");
//   }
// }


// // ==================== E] SWITCH ====================

// //1
// let m = 2;
// switch (m) {
//   case 1: case 3: case 5: case 7: case 8: case 10: case 12:
//     console.log("31 Days"); break;
//   case 4: case 6: case 9: case 11:
//     console.log("30 Days"); break;
//   case 2: console.log("28 Days"); break;
//   default: console.log("Invalid Month");
// }

// //2
// let letter = "e";
// switch (letter.toLowerCase()) {
//   case "a": case "e": case "i": case "o": case "u":
//     console.log("Vowel"); break;
//   default: console.log("Consonant");
// }

// //3
// let season = 3;
// switch (season) {
//   case 1: case 2: console.log("Winter"); break;
//   case 3: case 4: console.log("Summer"); break;
//   default: console.log("Invalid Number");
// }

// //4
// let marks4 = 78;
// switch (true) {
//   case marks4 >= 75: console.log("Distinction"); break;
//   case marks4 >= 60: console.log("1st Class"); break;
//   case marks4 >= 50: console.log("2nd Class"); break;
//   case marks4 >= 35: console.log("3rd Class"); break;
//   default: console.log("Failed");
// }

// //5
// let role = "admin", action = "edit";
// switch (role) {
//   case "admin":
//     switch (action) {
//       case "create": console.log("Created"); break;
//       case "edit": console.log("Edited"); break;
//       case "delete": console.log("Deleted"); break;
//       default: console.log("Invalid Action");
//     }
//     break;
//   case "user": console.log("Limited Access"); break;
//   default: console.log("Invalid Role");
// }

// //6
// let fruit = "mango";
// switch (fruit) {
//   case "apple": console.log("Apple is red"); break;
//   case "mango": console.log("Mango is yellow"); break;
//   case "banana": console.log("Banana is yellow"); break;
//   default: console.log("Unknown fruit");
// }
// // Without break: Mango, Banana and Unknown all print.

// //7
// let val = "0";
// switch (val) {
//   case 0: console.log("Number zero"); break;
//   case "0": console.log("String zero"); break;
//   case false: console.log("Boolean false"); break;
//   case null: console.log("Null"); break;
//   case undefined: console.log("Undefined"); break;
//   default: console.log("Other Value");
// }

// //8
// let p = 10, q = 3, op = "**";
// switch (op) {
//   case "+": console.log(p + q); break;
//   case "-": console.log(p - q); break;
//   case "*": console.log(p * q); break;
//   case "/": console.log(q === 0 ? "Cannot divide by zero" : p / q); break;
//   case "%": console.log(p % q); break;
//   case "**": console.log(p ** q); break;
//   default: console.log("Invalid Operator");
// }

// //9
// let date = 15;
// switch (true) {
//   case date >= 1 && date <= 10:
//     console.log("Beginning of the month"); break;
//   case date >= 11 && date <= 20:
//     console.log("Middle of the month"); break;
//   case date >= 21 && date <= 31:
//     console.log("End of the month"); break;
//   default: console.log("Invalid Date");
// }

// //10
// let category = "veg", item = "paneer", size = "full";
// let price = 0;
// switch (category) {
//   case "veg":
//     switch (item) {
//       case "paneer": price = 200; break;
//       case "pizza": price = 250; break;
//       default: console.log("Invalid Item");
//     }
//     break;
//   case "nonveg":
//     switch (item) {
//       case "chicken": price = 300; break;
//       case "fish": price = 350; break;
//       default: console.log("Invalid Item");
//     }
//     break;
//   default: console.log("Invalid Category");
// }
// if (price > 0) {
//   switch (size) {
//     case "half": price /= 2; break;
//     case "full": break;
//     default: price = 0; console.log("Invalid Size");
//   }
//   if (price > 0) console.log("Order:", category, item, size, "₹" + price);
// }


// // ==================== F] TERNARY ====================

// //1
// let n8 = 14;
// console.log(n8 % 7 === 0 ? "Divisible by 7" : "Not Divisible by 7");

// //2
// let temp = 32;
// console.log(temp >= 30 ? "Hot Day" : "Pleasant Day");

// //3
// let str = "";
// console.log(str === "" ? "Empty String" : "String has content");

// //4
// let age4 = 16;
// console.log(age4 < 13 ? "Child" : age4 <= 19 ? "Teenager" : "Adult");

// //5
// let aa = 10, bb = 25, cc = 15;
// console.log(aa > bb ? (aa > cc ? aa : cc) : (bb > cc ? bb : cc));

// //6
// let marks5 = 65;
// console.log(marks5 >= 75 ? "Distinction" :
//   marks5 >= 60 ? "First Class" :
//   marks5 >= 50 ? "Second Class" :
//   marks5 >= 35 ? "Pass" : "Fail");

// //7
// let n9 = -8;
// console.log(n9 === 0 ? "Zero" :
//   n9 > 0 ? (n9 % 2 === 0 ? "Positive Even" : "Positive Odd") :
//   (n9 % 2 === 0 ? "Negative Even" : "Negative Odd"));

// //8
// let yr = 2024;
// console.log(yr % 4 === 0 ?
//   (yr % 100 !== 0 ? "Leap Year" :
//     (yr % 400 === 0 ? "Leap Year" : "Not a Leap Year")) :
//   "Not a Leap Year");

// //9
// let userRole = "admin", userAction = "delete";
// console.log(userRole === "admin" ?
//   (userAction === "delete" ? "Admin Delete" :
//     userAction === "edit" ? "Admin Edit" : "Admin Other") :
//   userRole === "user" ?
//     (userAction === "view" ? "User View" : "User Restricted") :
//     "Invalid Role");

// //10
// let cartTotal = 6000;
// let result = {
//   discount: cartTotal >= 5000 ? 20 :
//     cartTotal >= 2000 ? 10 :
//     cartTotal >= 1000 ? 5 : 0,
//   finalAmount: cartTotal * (1 -
//     (cartTotal >= 5000 ? 0.20 :
//       cartTotal >= 2000 ? 0.10 :
//       cartTotal >= 1000 ? 0.05 : 0))
// };
// console.log(result);
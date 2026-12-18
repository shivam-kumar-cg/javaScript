
//1 

// A function in JavaScript is a block of code that performs a
// specific task whenever it is called.

// Advantages of functions:
// 1. Code can be reused.
// 2. Code becomes easy to understand.
// 3. It reduces repetition.
// 4. It makes debugging easier.



//2 Function Declaration

function greetStudent(name) {
    return "Hello " + name + ", welcome to CodingGita!";
}

console.log(greetStudent("Rahul"));
console.log(greetStudent("Shivam"));

// Output:
// Hello Rahul, welcome to CodingGita!
// Hello Shivam, welcome to CodingGita!



 //3 Hoisting

// Hoisting means function declarations can be called
// before they appear in the code.

sayHello();

function sayHello() {
    console.log("Hello Student!");
}

// Output:
// Hello Student!

// It works because JavaScript hoists function declarations
// before executing the code.



//4 

const calculateAverage = function(a, b, c) {
    return (a + b + c) / 3;
};

console.log(calculateAverage(80, 90, 70));

// Output:
// 80



//5 Parameters vs Arguments

// Parameters are variables written in the function definition.
// Arguments are actual values passed when calling the function.

function multiply(x, y) {
    return x * y;
}

console.log(multiply(12, 5));

// Parameters: x, y
// Arguments: 12, 5
// Output:
// 60



//6 Return Statement

function isEven(number) {
    if (number % 2 === 0) {
        return true;
    } else {
        return false;
    }
}

console.log(isEven(24));
console.log(isEven(17));

// Output:
// true
// false



//7 Multiple Parameters

function findPercentage(obtainedMarks, totalMarks) {
    return (obtainedMarks / totalMarks) * 100;
}

console.log(findPercentage(456, 500) + "%");

// Output:
// 91.2%



//8 Function Without Return

// A function without a return statement returns undefined.

function showMessage() {
    console.log("Welcome to JavaScript!");
}

let result = showMessage();

console.log(result);

// Output:
// Welcome to JavaScript!
// undefined



//9 Practical Application - Simple Interest

const calculateSimpleInterest = function(principal, rate, time) {
    return (principal * rate * time) / 100;
};

console.log(calculateSimpleInterest(10000, 5, 2));

// Output:
// 1000



//10 Mixed Concept Question

// a) A function declaration can be called before its definition.
// A function expression stored in const or let cannot normally
// be called before the assignment is completed.

// b)

function studentMarks(name, marks) {
    return "Student " + name + " has scored " + marks + " marks.";
}

console.log(studentMarks("Rahul", 85));
console.log(studentMarks("Priya", 92));

// Output:
// Student Rahul has scored 85 marks.
// Student Priya has scored 92 marks.



//11 Function Scope

// Local scope: A variable declared inside a function.
// Global scope: A variable declared outside a function.

let course = "JavaScript";

function displayAge() {
    let age = 20;
    console.log(age);
}

function displayCourse() {
    console.log(course);
}

displayAge();
displayCourse();

// Output:
// 20
// JavaScript

// console.log(age); 
// This gives a ReferenceError because age is local
// to displayAge() and cannot be accessed outside it.



//12 Combining Multiple Concepts

function analyzeStudent(name, m1, m2, m3) {
    let total = m1 + m2 + m3;
    let average = total / 3;

    return name + " scored total " + total +
           " with average " + average;
}

console.log(analyzeStudent("Rahul", 80, 90, 70));
console.log(analyzeStudent("Priya", 85, 75, 95));

// Output:
// Rahul scored total 240 with average 80
// Priya scored total 255 with average 85



//13 Nested Functions

// A nested function is a function written inside another function.



//scope







// //1
// var city = "Surat";

// function display() {
//     var country = "India";
//     console.log(city);
//     console.log(country);
// }

// display();


// //2
// var price = 500;

// function calculate() {
//     var tax = 50;
//     console.log(price + tax);
// }

// calculate();
// console.log(price);


// //3
// var college = "ABC College";

// function student() {
//     var name = "Rahul";
//     var age = 20;
// }

// function teacher() {
//     var subject = "JavaScript";
// }


// //4
// function first() {
//     var number = 100;
// }

// function second() {
//     console.log(number);
// }

// first();
// second();


// //5
// var name = "Shivam";

// function showDetails() {
//     var age = 18;
//     console.log(name);
//     console.log(age);
// }

// showDetails();
// console.log(name);


// //6
// var game = "Cricket";

// function play() {
//     console.log("I like " + game);
// }

// play();
// console.log(game);


// //7
// var language = "English";

// function showLanguage() {
//     console.log(language);
// }

// function changeLanguage() {
//     language = "Gujarati";
// }

// showLanguage();
// changeLanguage();
// showLanguage();
// console.log(language);


// //8
// function displayMarks() {
//     console.log(marks);
// }

// var marks = 75;
// displayMarks();


// //9
// var color = "Red";

// function showColor() {
//     var message = "Favorite color: ";
//     console.log(message + color);
// }

// showColor();
// console.log(color);
// console.log(message);


// //10
// var school = "Sunrise School";

// function showSchool() {
//     console.log(school);
// }

// function updateSchool() {
//     school = "Green Valley School";
// }

// showSchool();
// updateSchool();
// console.log(school);


// //11
// function calculateTotal() {
//     var first = 100;
//     var second = 200;
//     console.log(first + second);
// }

// calculateTotal();
// console.log(first);


// //12
// function employee() {
//     var salary = 30000;
// }

// employee();
// console.log(salary);


// //13
// var number = 15;

// function test() {
//     var number = 25;
//     console.log(number);
// }

// test();
// console.log(number);


// //14
// function calculate() {
//     var result = 40;
//     result = result + 10;
//     console.log(result);
// }

// calculate();
// calculate();


// //15
// function calculateArea() {
//     var length = 8;
//     var width = 4;
//     var area = length * width;
//     console.log(area);
// }

// calculateArea();


// //16
// if (10 > 5) {
//     var result = "Success";
// }

// console.log(result);


// //17
// var number = 1;

// if (true) {
//     var number = 2;
// }

// console.log(number);


// //18
// var message = "Start";

// {
//     var message = "End";
// }

// console.log(message);


// //19
// if (false) {
//     var result = 100;
// }

// console.log(result);


// //20
// if (true) {
//     let secret = "Hidden";
// }

// console.log(secret);


// //21
// for (var number = 2; number <= 6; number += 2) {
//     console.log(number);
// }

// console.log("Final:", number);


// //22
// var count = 10;

// for (var count = 1; count <= 3; count++) {
//     console.log(count);
// }

// console.log("Count:", count);


// //23
// var i = 5;

// while (i > 2) {
//     console.log(i);
//     i--;
// }

// console.log("After loop:", i);


// //24
// for (var item = 1; item <= 3; item++) {
//     console.log("Item:", item);
// }

// console.log("Last item:", item);


// //25
// for (let step = 1; step <= 4; step++) {
//     console.log(step);
// }

// console.log(step);


// //26
// function calculate() {
//     for (var number = 1; number <= 3; number++) {
//         console.log(number * 10);
//     }

//     console.log("Final:", number);
// }

// calculate();


// //27
// function student() {
//     for (var marks = 60; marks <= 80; marks += 10) {
//         console.log(marks);
//     }

//     console.log(marks);
// }

// student();
// console.log(marks);


// //28
// function test() {
//     var value = 5;

//     while (value < 8) {
//         console.log(value);
//         value++;
//     }

//     console.log("Final value:", value);
// }

// test();


// //29
// function calculate() {
//     for (var i = 1; i <= 2; i++) {
//         console.log(i);
//     }
// }

// console.log(i);
// calculate();


// //30
// function printNumbers() {
//     for (var i = 1; i <= 5; i++) {
//         console.log(i);
//     }

//     console.log(i);
// }

// printNumbers();
// console.log(i);


// //31
// console.log(score);
// var score = 90;
// console.log(score);


// //32
// var a = 10;

// function test() {
//     console.log(a);
//     var a = 20;
//     console.log(a);
// }

// test();


// //33
// console.log(first);
// console.log(second);

// var first = 100;
// var second = 200;

// console.log(first);
// console.log(second);


// //34
// function calculate() {
//     console.log(total);
//     var total = 50;
//     console.log(total);
// }

// calculate();


// //35
// var price = 100;

// function showPrice() {
//     console.log(price);
//     var price = 500;
// }

// showPrice();
// console.log(price);


// //36
// sayHello();

// function sayHello() {
//     console.log("Hello from CodingGita");
// }


// //37
// display();

// function display() {
//     console.log("Function is hoisted completely");
// }


// //38
// greet();

// var greet = function() {
//     console.log("Hi");
// };


// //39
// console.log(typeof myFunc);

// function myFunc() {
//     return "I am hoisted";
// }

// console.log(myFunc());


// //40
// var college = "CodingGita";

// showCollege();

// function showCollege() {
//     console.log("Welcome to " + college);
// }


// //41
// var institute = "CodingGita";

// function department() {
//     var dept = "CSE";

//     function batch() {
//         var year = 2025;
//         console.log(year);
//         console.log(dept);
//         console.log(institute);
//     }

//     batch();
// }

// department();


// //42
// var globalVar = "I am global";

// function outer() {
//     var outerVar = "I am outer";

//     function inner() {
//         console.log(globalVar);
//         console.log(outerVar);
//         console.log(innerVar);
//     }

//     inner();
// }

// outer();


// //43
// var a = 1;

// function level1() {
//     var b = 2;

//     function level2() {
//         var c = 3;

//         function deep() {
//             console.log(a, b, c);
//         }

//         deep();
//     }

//     level2();
// }

// level1();


// //44
// var x = "global";

// function first() {
//     var x = "first";

//     function second() {
//         console.log(x);
//     }

//     second();
// }

// first();
// console.log(x);


// //45
// var globalName = "Shivam";

// function outer() {
//     var outerName = "Rahul";

//     function middle() {
//         var middleName = "Aman";

//         function inner() {
//             var innerName = "Jenil";

//             console.log(innerName);
//             console.log(middleName);
//             console.log(outerName);
//             console.log(globalName);
//         }

//         inner();
//     }

//     middle();
// }

// outer();


// //46
// var score = 50;

// function test() {
//     var score = 90;
//     console.log(score);
// }

// test();
// console.log(score);


// //47
// var name = "Global Name";

// function show() {
//     var name = "Local Name";
//     console.log(name);
// }

// show();
// console.log(name);


// //48
// var value = 10;

// function update() {
//     value = 20;
//     console.log(value);
// }

// update();
// console.log(value);


// //49
// var color = "Blue";

// function changeColor() {
//     var color = "Red";
//     console.log("Inside:", color);
// }

// changeColor();
// console.log("Outside:", color);


// //50
// var marks = 70;

// function showMarks() {
//     var marks = 95;
//     console.log(marks);
// }

// showMarks();
// console.log(marks);


// //51
// function outer() {
//     var teacher = "Kartik Sir";

//     function inner() {
//         var student = "Jenil";
//         console.log(student);
//         console.log(teacher);
//     }

//     inner();
// }

// outer();


// //52
// function parent() {
//     var a = "Parent";

//     function child() {
//         var b = "Child";

//         function grandchild() {
//             var c = "Grandchild";
//             console.log(a);
//             console.log(b);
//             console.log(c);
//         }

//         grandchild();
//     }

//     child();
// }

// parent();


// //53
// function outer() {
//     var secret = "Hidden";

//     function inner() {
//         console.log(secret);
//     }
// }

// inner();
// outer();


// //54
// function createMessage() {
//     var greeting = "Hello";

//     function show() {
//         console.log(greeting + " students");
//     }

//     return show;
// }

// var messageFunc = createMessage();
// messageFunc();


// //55
// function studentInfo() {
//     var name = "Shivam";
//     var course = "JavaScript";

//     function display() {
//         console.log(name);
//         console.log(course);
//     }

//     display();
// }

// studentInfo();


// //56
// function test() {
//     x = 100;
// }

// test();
// console.log(x);


// //57
// if (true) {
//     var x = 20;
// }

// console.log(x);


// //58
// console.log(a);
// var a = 10;


// //59
// var x = 10;
// var x = 20;
// console.log(x);


// //60
// function calculate() {
//     var total = 0;

//     for (var i = 1; i <= 5; i++) {
//         total = total + i;
//     }

//     console.log(total);
// }

// calculate();
// console.log(total);
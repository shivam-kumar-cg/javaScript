
// // 1
// // Array is a collection of multiple values stored in one variable.
// // Position of a value is called index.
// // Array index starts from 0.

// var numbers = [10, 20, 30, 40];

// //4
// console.log(numbers[2]);

// //5
// console.log(numbers.indexOf(40));


// // 2
// //1
// var students = ["Jenil", "Mahir", "Priyesha", "Yashvi"];

// //2
// // Array literal [] is recommended.

// //3
// var students = ["Jenil", "Mahir", "Priyesha", "Yashvi"];

// //4
// var marks = new Array(85, 90, 78);

// //5
// // new keyword is used with the Array constructor.


// // 3
// //1
// // We use the index inside square brackets.

// //2
// var students = ["Jenil", "Mahir", "Priyesha"];
// console.log(students[0]);

// //3
// console.log(students[2]);

// //4
// console.log(students[10]);

// //5
// var colors = ["Red", "Blue", "Green"];
// console.log(colors[0]);


// // 4
// //1
// // We can update an element by assigning a new value to its index.

// //2
// var marks = [80, 75, 90];
// marks[1] = 95;

// //3
// console.log(marks);

// //4
// // False. No special update() method is required.

// //5
// marks[5] = 100;
// console.log(marks);


// // 5
// //1
// // length property tells us the number of elements.

// //2
// var arr = [1, 2, 3, 4];
// console.log(arr.length);

// //3
// var emptyArray = [];
// console.log(emptyArray.length);

// //4
// // length helps us know how many elements are in an array.

// //5
// // length is a property, not a function.


// // 6
// //1
// // for loop and while loop.

// //2
// // i < students.length

// //3
// // Increment step is placed after accessing the array element.

// //4
// var students = ["Jenil", "Mahir", "Priyesha"];

// for (var i = 0; i < students.length; i++) {
//     console.log(students[i]);
// }

// //5
// // Using <= accesses one extra invalid index.
// // That extra access gives undefined.

// //6
// var subject = ["Maths", "English", "Science"];

// for (var value of subject) {
//     console.log(value);
// }

// //7
// // for...of directly gives values without needing an index.

// //8
// const colors = ["Red", "Blue", "Green"];

// for (const color of colors) {
//     console.log(colors.indexOf(color));
// }


// // 7
// //1
// // push() adds an element at the end.

// //2
// // unshift() adds an element at the beginning.

// //3
// let nums = [1, 2, 3];
// nums.push(4);
// console.log(nums);

// //4
// nums.unshift(0);
// console.log(nums);

// //5
// // True. Both methods modify the original array.


// // 8
// //1
// // pop() removes the last element.

// //2
// // shift() removes the first element.

// //3
// let nums = [100, 200, 300, 400, 500];
// nums.pop();
// console.log(nums);

// //4
// nums.shift();
// console.log(nums);

// //5
// // Both methods return the removed element.


// // 9
// //1
// // indexOf() returns the index if the value is found.

// //2
// // If the value is not found, indexOf() returns -1.

// //3
// const names = ["Jenil", "Mahir", "Arjun"];
// console.log(names.indexOf("Mahir"));

// //4
// console.log(names.indexOf("Krishna"));

// //5
// var students = ["Jenil", "Mahir", "Priyesha"];
// console.log(students.indexOf("Priyesha"));


// // 10
// //1
// // Yes, JavaScript arrays can store different data types.

// //2
// var data = [100, "Hello", true, null];

// //3
// for (var i = 0; i < data.length; i++) {
//     console.log(typeof data[i]);
// }

// //4
// const data2 = [100, "Hello", true, null];
// console.log(typeof data2[0]);

// //5
// console.log(typeof data2[2]);


// // 11
// //1
// var matrix = [
//     [10, 20],
//     [30, 40],
//     [50, 60],
//     [70, 80]
// ];

// for (var i = 0; i < matrix.length; i++) {
//     console.log(matrix[i][1]);
// }

// //2
// const marks2 = [
//     [85, 90, 78],
//     [70, 75, 80],
//     [88, 82, 95],
//     [60, 65, 70]
// ];

// for (var i = 0; i < marks2[2].length; i++) {
//     console.log(marks2[2][i]);
// }

// //3
// var matrix3 = [
//     [1, 2, 3, 4],
//     [5, 6, 7, 8],
//     [9, 10, 11, 12]
// ];

// var totalElements = 0;

// for (var i = 0; i < matrix3.length; i++) {
//     totalElements = totalElements + matrix3[i].length;
// }

// console.log(totalElements);

// //4
// var matrix4 = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ];

// matrix4[1][1] = 0;
// console.log(matrix4);

// //5
// var matrix5 = [
//     [10, 20, 30],
//     [40, 50, 60],
//     [70, 80, 90]
// ];

// console.log(matrix5[0][2]);


// // 12
// //1
// // marks[i] represents the marks array of one student.

// //2
// // marks.length automatically gives the number of students.
// // It avoids hard-coding the number of students.

// //3
// // If one student has only 2 marks, adding the third mark
// // will use undefined and the total will become NaN.

// const studentMarks = [
//     [85, 90, 92],
//     [70, 75],
//     [88, 82, 89]
// ];

// for (var i = 0; i < studentMarks.length; i++) {
//     var currentMarks = studentMarks[i];
//     var total = 0;

//     for (var j = 0; j < currentMarks.length; j++) {
//         total = total + currentMarks[j];
//     }

//     var average = total / currentMarks.length;
//     console.log("Student " + (i + 1) + " average: " + average);
// }


// // 13
// //1
// const arr2 = [10, 20, 30];
// console.log(arr2[3]);

// //3
// // arr[arr.length] = 10 adds a new element at the end.
// // It does not replace the last element.

// //4
// let arr3 = [10, 20, 30];
// arr3[2] = 40;
// console.log(arr3);

// //5
// // A sparse array has empty slots between its indexes.

// var sparseArray = [10, 20];
// sparseArray[5] = 60;
// console.log(sparseArray);

// //6
// // False. Accessing an invalid index normally returns undefined.

// //7
// // An array stores ordered values using numeric indexes.
// // An object stores values using named keys.


// // 14
// //1
// const numbers2 = [12, 7, 18, 25, 4, 9, 30];

// for (var i = 0; i < numbers2.length; i++) {
//     if (numbers2[i] % 2 === 0) {
//         console.log(numbers2[i]);
//     }
// }

// //2
// const cities = ["Ahmedabad", "Surat", "Rajkot", "Vadodara", "Bhavnagar"];

// for (var i = cities.length - 1; i >= 0; i--) {
//     console.log(cities[i]);
// }

// //3
// const scores = [12, 45, 7, 89, 23];

// var largest = scores[0];
// var secondLargest = scores[0];

// for (var i = 1; i < scores.length; i++) {
//     if (scores[i] > largest) {
//         secondLargest = largest;
//         largest = scores[i];
//     } else if (scores[i] > secondLargest && scores[i] !== largest) {
//         secondLargest = scores[i];
//     }
// }

// console.log(secondLargest);

// //4
// const colors2 = ["Red", "Blue", "Green", "Yellow"];

// colors2.push("Purple");
// colors2.unshift("Black");

// console.log(colors2);

// //5
// const matrix6 = [
//     [10, 20, 30],
//     [40, 50, 60]
// ];

// var sum = 0;

// for (var i = 0; i < matrix6.length; i++) {
//     for (var j = 0; j < matrix6[i].length; j++) {
//         sum = sum + matrix6[i][j];
//     }
// }

// console.log(sum);

// //6
// const marks3 = [45, 67, 89, 32, 76, 91, 54];

// var count = 0;

// for (var i = 0; i < marks3.length; i++) {
//     if (marks3[i] > 50) {
//         count++;
//     }
// }

// console.log(count);

// //7
// const matrix7 = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ];

// for (var i = 0; i < matrix7.length; i++) {
//     console.log(matrix7[i][i]);
// }


// // 15
// // Q1
// const arr4 = [5, 10, 15, 20];
// console.log(arr4[arr4.length - 1]);

// // Q2
// const arr5 = [10, 20, 30];
// arr5.unshift(5);

// // Q3
// const fruits = ["Apple", "Banana", "Mango"];
// console.log(fruits.indexOf("Orange"));

// // Q4
// // c) Arrays can store mixed data types.

// // Q5
// let nums2 = [1, 2, 3];
// nums2.pop();
// nums2.push(4);
// console.log(nums2);

// // Q6
// const matrix8 = [
//     [10, 20],
//     [30, 40],
//     [50, 60]
// ];

// console.log(matrix8[2][1]);

// // Q7
// const data3 = [10, "Hello", false];
// console.log(typeof data3[1]);


// // 16-A
// const cart = [
//     ["Laptop", 45000, 1],
//     ["Mouse", 800, 2],
//     ["Keyboard", 1500, 1],
//     ["Headphones", 2500, 1]
// ];

// var grandTotal = 0;

// for (var i = 0; i < cart.length; i++) {
//     var productName = cart[i][0];
//     var price = cart[i][1];
//     var quantity = cart[i][2];

//     var itemTotal = price * quantity;

//     console.log("Product:", productName);
//     console.log("Price:", price);
//     console.log("Quantity:", quantity);
//     console.log("Item Total:", itemTotal);

//     grandTotal = grandTotal + itemTotal;
// }

// console.log("Grand Total:", grandTotal);

// var finalAmount = grandTotal;

// if (grandTotal > 50000) {
//     finalAmount = grandTotal - (grandTotal * 10 / 100);
// }

// console.log("Final Payable Amount:", finalAmount);


// // 16-B
// const attendance = [
//     ["Jenil", ["P", "P", "A", "P", "P"]],
//     ["Mahir", ["P", "A", "P", "P", "A"]],
//     ["Yashvi", ["P", "P", "P", "P", "P"]],
//     ["Arjun", ["A", "A", "P", "P", "A"]]
// ];

// var highestAttendance = 0;
// var topStudent = "";

// for (var i = 0; i < attendance.length; i++) {
//     var studentName = attendance[i][0];
//     var studentAttendance = attendance[i][1];

//     var present = 0;
//     var absent = 0;

//     for (var j = 0; j < studentAttendance.length; j++) {
//         if (studentAttendance[j] === "P") {
//             present++;
//         } else {
//             absent++;
//         }
//     }

//     var percentage = (present / studentAttendance.length) * 100;

//     var status;

//     if (percentage >= 75) {
//         status = "Good";
//     } else {
//         status = "Low Attendance";
//     }

//     console.log("Name:", studentName);
//     console.log("Present:", present);
//     console.log("Absent:", absent);
//     console.log("Attendance:", percentage + "%");
//     console.log("Status:", status);

//     if (percentage > highestAttendance) {
//         highestAttendance = percentage;
//         topStudent = studentName;
//     }
// }

// console.log("Highest Attendance:", topStudent);


// // 16-C
// const movies = [
//     ["Inception", [9, 8, 9, 10, 8]],
//     ["Avatar", [7, 8, 7, 6, 8]],
//     ["Interstellar", [10, 9, 9, 10, 9]],
//     ["Joker", [8, 7, 8, 9, 8]]
// ];

// var highestAverage = 0;
// var bestMovie = "";

// for (var i = 0; i < movies.length; i++) {
//     var movieName = movies[i][0];
//     var ratings = movies[i][1];

//     var totalRating = 0;

//     for (var j = 0; j < ratings.length; j++) {
//         totalRating = totalRating + ratings[j];
//     }

//     var average = totalRating / ratings.length;

//     var verdict;

//     if (average >= 9) {
//         verdict = "Excellent";
//     } else if (average >= 7) {
//         verdict = "Good";
//     } else {
//         verdict = "Average";
//     }

//     console.log("Movie:", movieName);
//     console.log("Ratings:", ratings);
//     console.log("Average Rating:", average);
//     console.log("Verdict:", verdict);

//     if (average > highestAverage) {
//         highestAverage = average;
//         bestMovie = movieName;
//     }
// }

// console.log("Highest Rated Movie:", bestMovie);


// // 16-D
// const temperatures = [
//     ["Monday", 32],
//     ["Tuesday", 35],
//     ["Wednesday", 30],
//     ["Thursday", 28],
//     ["Friday", 33],
//     ["Saturday", 36],
//     ["Sunday", 31]
// ];

// var highestTemp = temperatures[0][1];
// var lowestTemp = temperatures[0][1];

// var highestDay = temperatures[0][0];
// var lowestDay = temperatures[0][0];

// var totalTemp = 0;

// for (var i = 0; i < temperatures.length; i++) {
//     var day = temperatures[i][0];
//     var temp = temperatures[i][1];

//     console.log(day, temp);

//     totalTemp = totalTemp + temp;

//     if (temp > highestTemp) {
//         highestTemp = temp;
//         highestDay = day;
//     }

//     if (temp < lowestTemp) {
//         lowestTemp = temp;
//         lowestDay = day;
//     }

//     if (temp >= 35) {
//         console.log("Heat Alert on " + day);
//     }
// }

// var averageTemp = totalTemp / temperatures.length;

// console.log("Highest:", highestTemp, highestDay);
// console.log("Lowest:", lowestTemp, lowestDay);
// console.log("Average:", averageTemp);


// // 17
// // Q1
// var matrix9 = [
//     [10, 20, 30, 40],
//     [50, 60, 70, 80],
//     [90, 11, 22, 33]
// ];

// for (var i = 0; i < matrix9[0].length; i++) {
//     console.log(matrix9[0][i]);
// }


// // Q2
// var matrix10 = [
//     [10, 20, 30],
//     [40, 50, 60],
//     [70, 80, 90],
//     [11, 22, 33]
// ];

// for (var i = 0; i < matrix10.length; i++) {
//     console.log(matrix10[i][1]);
// }


// // Q3
// var matrix11 = [
//     [10, 20, 30, 40],
//     [50, 60, 70, 80],
//     [90, 11, 22, 33],
//     [44, 55, 66, 77]
// ];

// for (var i = 0; i < matrix11.length; i++) {
//     console.log(matrix11[i][i]);
// }


// // Q4
// var matrix12 = [
//     [10, 20, 30, 40],
//     [50, 60, 70, 80],
//     [90, 11, 22, 33],
//     [44, 55, 66, 77]
// ];

// for (var i = 0; i < matrix12.length; i++) {
//     console.log(matrix12[i][matrix12.length - 1 - i]);
// }


// // Q5
// var matrix13 = [
//     [10, 20, 30, 40],
//     [50, 60, 70, 80],
//     [90, 11, 22, 33]
// ];

// var lastRow = matrix13.length - 1;

// for (var i = 0; i < matrix13[lastRow].length; i++) {
//     console.log(matrix13[lastRow][i]);
// }


// // Q6
// var matrix14 = [
//     [10, 20, 30],
//     [40, 50, 60],
//     [70, 80, 90],
//     [11, 22, 33]
// ];

// for (var i = 0; i < matrix14.length; i++) {
//     console.log(matrix14[i][0]);
// }


// // Q7
// var matrix15 = [
//     [10, 20, 30],
//     [40, 50, 60],
//     [70, 80, 90]
// ];

// for (var i = 0; i < matrix15[0].length; i++) {
//     console.log(matrix15[0][i]);
// }

// for (var i = 1; i < matrix15.length; i++) {
//     console.log(matrix15[i][matrix15[i].length - 1]);
// }

// for (var i = matrix15[matrix15.length - 1].length - 2; i >= 0; i--) {
//     console.log(matrix15[matrix15.length - 1][i]);
// }

// for (var i = matrix15.length - 2; i > 0; i--) {
//     console.log(matrix15[i][0]);
// }


// // Q8
// var matrix16 = [
//     [10, 20, 30],
//     [40, 50, 60],
//     [70, 80, 90]
// ];

// for (var i = 0; i < matrix16.length; i++) {
//     for (var j = matrix16[i].length - 1; j >= 0; j--) {
//         console.log(matrix16[i][j]);
//     }
// }


// // Q9
// var matrix17 = [
//     [10, 20, 30],
//     [40, 50, 60],
//     [70, 80, 90]
// ];

// for (var j = 0; j < matrix17[0].length; j++) {
//     for (var i = 0; i < matrix17.length; i++) {
//         console.log(matrix17[i][j]);
//     }
// }


// // Q10
// var matrix18 = [
//     [10, 20, 30],
//     [40, 50, 60],
//     [70, 80, 90]
// ];

// var top = 0;
// var bottom = matrix18.length - 1;
// var left = 0;
// var right = matrix18[0].length - 1;

// while (top <= bottom && left <= right) {

//     for (var i = left; i <= right; i++) {
//         console.log(matrix18[top][i]);
//     }
//     top++;

//     for (var i = top; i <= bottom; i++) {
//         console.log(matrix18[i][right]);
//     }
//     right--;

//     if (top <= bottom) {
//         for (var i = right; i >= left; i--) {
//             console.log(matrix18[bottom][i]);
//         }
//         bottom--;
//     }

//     if (left <= right) {
//         for (var i = bottom; i >= top; i--) {
//             console.log(matrix18[i][left]);
//         }
//         left++;
//     }
// }







// //ARRAY METHODS








// //1
// var colors = ["Red", "Blue", "Green"];
// colors.push("Yellow", "Purple");
// console.log(colors);

// //2
// var numbers = [];
// numbers.push(5);
// numbers.push(10);
// numbers.push(15);
// console.log(numbers);

// //3
// var items = ["Pen", "Book"];
// items.push("Eraser", "Scale");
// console.log(items);

// //4
// // push() adds new elements at the end of an array.

// //5
// // Yes, push() changes the original array.


// //6
// var nums = [10, 20, 30, 40, 50];

// var removed1 = nums.pop();
// var removed2 = nums.pop();

// console.log(nums);
// console.log(removed1);
// console.log(removed2);

// //7
// var colors2 = ["Red", "Blue", "Green"];

// var removedColor = colors2.pop();

// console.log(colors2);
// console.log(removedColor);

// //8
// var numbers2 = [100, 200, 300, 400];

// var removedNumber = numbers2.pop();

// console.log(removedNumber);
// console.log(numbers2);

// //9
// // pop() returns the element removed from the end of an array.

// //10
// // pop() on an empty array returns undefined.


// //11
// var subjects = ["CSS", "JavaScript"];

// subjects.unshift("HTML");
// console.log(subjects);

// //12
// var nums2 = [20, 30];

// nums2.unshift(5, 10);
// console.log(nums2);

// //13
// var cities = [];

// cities.unshift("Ahmedabad");
// cities.unshift("Surat");
// cities.unshift("Rajkot");

// console.log(cities);

// //14
// // unshift() adds new elements at the beginning of an array.

// //15
// // Yes, unshift() can add multiple elements in one call.


// //16
// var cityNames = ["Ahmedabad", "Surat", "Rajkot", "Vadodara"];

// var removedCity = cityNames.shift();

// console.log(cityNames);
// console.log(removedCity);

// //17
// var numbers3 = [10, 20, 30, 40];

// var firstRemoved = numbers3.shift();
// var secondRemoved = numbers3.shift();

// console.log(numbers3);
// console.log(firstRemoved);
// console.log(secondRemoved);

// //18
// var fruits = ["Apple", "Banana", "Mango"];

// var removedFruit = fruits.shift();

// console.log(removedFruit);
// console.log(fruits);

// //19
// // shift() removes the first element.
// // pop() removes the last element.

// //20
// // shift() returns the element removed from the beginning.


// //21
// var fruits2 = ["Apple", "Banana", "Mango", "Orange", "Grapes", "Kiwi"];

// console.log(fruits2.indexOf("Mango"));
// console.log(fruits2.indexOf("Pineapple"));

// //22
// var letters = ["A", "B", "C", "B", "D"];

// console.log(letters.indexOf("B"));

// //23
// var studentNames = ["Jenil", "Mahir", "Shivam", "Yashvi"];

// console.log(studentNames.indexOf("Shivam"));

// //24
// // indexOf() returns -1 if the element is not found.

// //25
// // indexOf() returns the index of the first occurrence.


// //26
// var animals = ["Cat", "Dog", "Cat", "Lion", "Cat"];

// console.log(animals.lastIndexOf("Cat"));

// //27
// var letters2 = ["X", "Y", "Z", "Y", "X"];

// console.log(letters2.lastIndexOf("Y"));
// console.log(letters2.lastIndexOf("X"));

// //28
// var numbers4 = [10, 20, 30, 20, 50];

// console.log(numbers4.lastIndexOf(20));

// //29
// // indexOf() finds the first occurrence.
// // lastIndexOf() finds the last occurrence.

// //30
// // We use lastIndexOf() when we need the last position
// // of an element that appears more than once.


// //31
// var friends = ["Jenil", "Mahir", "Shivam", "Arjun"];

// if (friends.includes("Shivam")) {
//     console.log("Friend is present");
// } else {
//     console.log("Friend is not present");
// }

// //32
// var numbers5 = [11, 22, 33, 44];

// console.log(numbers5.includes(33));
// console.log(numbers5.includes(55));

// //33
// var subjects2 = ["Maths", "English", "Science", "Computer"];

// console.log(subjects2.includes("Science"));
// console.log(subjects2.includes("History"));

// //34
// // includes() returns true or false.

// //35
// // Yes, includes() works with both numbers and strings.


// //36
// var numbers6 = [10, 20, 30, 40, 50];

// console.log(numbers6);
// numbers6.reverse();
// console.log(numbers6);

// //37
// var letters3 = ["A", "B", "C", "D"];

// letters3.reverse();
// console.log(letters3);

// //38
// var cities2 = ["Ahmedabad", "Surat", "Rajkot", "Vadodara"];

// cities2.reverse();
// console.log(cities2);

// //39
// // reverse() modifies the original array.

// //40
// // In-place means the original array is changed directly.


// //41
// var studentNames2 = ["Jenil", "Mahir", "Arjun", "Yashvi", "Shivam"];

// studentNames2.sort();
// console.log(studentNames2);

// //42
// var animals2 = ["Dog", "Cat", "Elephant", "Ant"];

// animals2.sort();
// console.log(animals2);

// //43
// var numbers7 = [40, 100, 5, 25];

// numbers7.sort();
// console.log(numbers7);

// //44
// // sort() converts numbers to strings by default.
// // It compares them alphabetically, not numerically.

// //45
// // Yes, sort() changes the original array.


// //46
// var languages = ["JavaScript", "Python", "Java", "C"];

// var languageString = languages.join(" | ");

// console.log(languageString);

// //47
// var webLanguages = ["HTML", "CSS", "JavaScript"];

// var result = webLanguages.join(" - ");

// console.log(result);

// //48
// var favoriteSubjects = ["Maths", "Science", "Computer"];

// var subjectString = favoriteSubjects.join(" / ");

// console.log(subjectString);

// //49
// // If no separator is passed, join() uses a comma.

// //50
// // join() returns a string.


// //51
// var arr1 = [10, 20, 30];
// var arr2 = [40, 50, 60];

// var combined = arr1.concat(arr2);

// console.log(combined);
// console.log(arr1);
// console.log(arr2);

// //52
// var firstArray = [1, 2];
// var secondArray = [3, 4];

// var combinedArray = firstArray.concat(secondArray);

// console.log(combinedArray);

// //53
// var array1 = [10, 20];
// var array2 = [30, 40];
// var array3 = [50, 60];

// var allArrays = array1.concat(array2, array3);

// console.log(allArrays);

// //54
// // No, concat() does not change the original arrays.

// //55
// // Yes, concat() can combine more than two arrays.


// //56
// var numbers8 = [5, 10, 15, 20, 25, 30];

// var extracted = numbers8.slice(2, 5);

// console.log(extracted);

// //57
// var numbers9 = [10, 20, 30, 40, 50];

// var newArray = numbers9.slice(1, 4);

// console.log(newArray);
// console.log(numbers9);

// //58
// var numbers10 = [10, 20, 30, 40, 50, 60];

// var firstThree = numbers10.slice(0, 3);

// console.log(firstThree);

// //59
// // No, slice() does not modify the original array.

// //60
// // If the second argument is omitted, slice() extracts
// // elements from the starting index to the end of the array.


// //61
// var students = ["Jenil", "Mahir", "Arjun"];

// students.splice(1, 0, "Krishna");

// console.log(students);

// //62
// var numbers11 = [10, 20, 30, 40, 50];

// numbers11.splice(1, 2, 25);

// console.log(numbers11);

// //63
// var numbers12 = [100, 200, 300];

// numbers12.splice(1, 1, 250);

// console.log(numbers12);

// //64
// // slice() extracts elements without changing the original array.
// // splice() can add, remove, or replace elements in the original array.

// //65
// // Yes, splice() changes the original array.


// //66
// var movies = ["Avatar", "Inception", "Titanic", "Joker"];

// var movieString = movies.toString();

// console.log(movieString);

// //67
// var numbers13 = [1, 2, 3, 4];

// var numberString = numbers13.toString();

// console.log(numberString);

// //68
// var subjects3 = ["Maths", "English", "Science"];

// var subjectsString = subjects3.toString();

// console.log(subjectsString);

// //69
// // toString() converts array elements into a string
// // using commas.
// // join() allows us to choose our own separator.

// //70
// // toString() uses a comma as the default separator.


// //71
// var numbers14 = [1, 2, 3, 4, 5, 6];

// numbers14.fill(10);

// console.log(numbers14);

// //72
// var numbers15 = [1, 2, 3, 4, 5];

// numbers15.fill(0);

// console.log(numbers15);

// //73
// var messages = ["A", "B", "C", "D"];

// messages.fill("Hello");

// console.log(messages);

// //74
// // Yes, fill() changes the original array.

// //75
// var numbers16 = [1, 2, 3, 4, 5];

// numbers16.fill(0, 1, 4);

// console.log(numbers16);
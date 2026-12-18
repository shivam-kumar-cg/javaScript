
// //1.
// {
//     let a = 10;
//     let b = a;
//     b = 20;
//     console.log(a);
//     console.log(b);
//     // a did not change because primitive values are copied independently.
// }

// //2.
// {
//     let str1 = "Hello";
//     let str2 = str1;
//     str2 = "CodingGita";
//     console.log(str1);
//     console.log(str2);
//     // Strings are primitive values, so they do not share a reference.
// }

// //3.
// {
//     let x = true;
//     let y = x;
//     y = false;
//     console.log(x);
//     console.log(y);
//     // Primitive values are copied by value.
// }

// //4.
// {
//     let num1 = 50;
//     let num2 = num1;
//     num2 = 100;

//     console.log(num1);
//     console.log(num2);

//     // Value copying creates an independent copy of a primitive.
//     // Reference copying makes two variables point to the same object.
// }


// // ==========================================
// // SECTION 2: OBJECTS ARE STORED BY REFERENCE
// // ==========================================

// //1.
// {
//     let student = { name: "Shivam", age: 19 };
//     let student2 = student;

//     console.log(student);
//     console.log(student2);
//     // Both variables hold a reference to the same object.
// }

// //2.
// {
//     let student = { name: "Rahul", age: 20, course: "JavaScript" };
//     let a = student;
//     let b = student;

//     b.age = 21;

//     console.log(student);
//     // Change is visible because all variables refer to the same object.
// }

// //3.
// /*
// Memory Description:


// Both variables contain a reference to the same object.
// */

// //4.
// {
//     let student = { name: "Aman", age: 19, marks: 80 };

//     let a = student;
//     let b = student;
//     let c = student;

//     a.name = "Rahul";
//     b.age = 20;
//     c.marks = 95;

//     console.log(student);
// }


// // ==========================================
// // SECTION 3: COPYING OBJECTS DOES NOT CREATE A NEW OBJECT
// // ==========================================

// //1.
// {
//     let student = { name: "Shivam", marks: 85 };
//     let student2 = student;

//     student2.marks = 95;

//     console.log(student);
//     console.log(student2);
//     // No new object was created; both refer to the same object.
// }

// //2.
// {
//     let obj1 = { name: "Aman", age: 20 };
//     let obj2 = obj1;

//     obj2.age = 21;

//     console.log(obj1);
//     console.log(obj2);

//     // Only one object exists in memory.
// }

// //3.
// {
//     let a = { name: "Rahul", marks: 80 };
//     let b = a;

//     b = { name: "Aman", marks: 90 };

//     console.log(a);
//     console.log(b);
//     // b now refers to a new object. The original object remains unchanged.
// }

// //4.
// {
//     let x = 10;
//     let y = x;
//     y = 20;

//     console.log(x, y);

//     let obj1 = { name: "Shivam" };
//     let obj2 = obj1;
//     obj2.name = "Rahul";

//     console.log(obj1);
//     console.log(obj2);

//     // Primitive assignment copies the value.
//     // Object assignment copies the reference.
// }



// // SECTION 4: CHANGES THROUGH ANY REFERENCE

// //1.
// {
//     let student = { name: "Aman", marks: 80 };
//     let a = student;
//     let b = student;

//     a.name = "Rahul";
//     b.marks = 95;

//     console.log(student);
// }

// //2.
// {
//     var s1 = { name: "Arvind", marks: 78 };
//     var s2 = s1;

//     s1.name = "Shivam";
//     s2.marks = 90;

//     console.log(s1);
//     console.log(s2);
// }

// //3.
// {
//     let student = { name: "Aman", course: "HTML", marks: 70 };

//     let a = student;
//     let b = student;
//     let c = student;

//     a.name = "Shivam";
//     b.course = "JavaScript";
//     c.marks = 95;

//     console.log(student);
// }

// //4.
// {
//     let obj1 = { name: "Rahul", age: 19 };
//     let obj2 = obj1;

//     obj2.name = "Shivam";

//     obj2 = { name: "Aman", age: 20 };

//     console.log(obj1);
//     console.log(obj2);

//     // The first change affected the original object.
//     // Reassignment made obj2 point to a new object.
// }


// // SECTION 5: REAL LIFE EXAMPLE (CODINGGITA)

// //1.
// {
//     let profile = {
//         name: "Shivam",
//         course: "JavaScript",
//         marks: 85
//     };

//     let display = profile;
//     display.marks = 95;

//     console.log(profile);
//     console.log(display);
// }

// //2.
// {
//     let profile = {
//         name: "Rahul",
//         course: "HTML",
//         marks: 80
//     };

//     let place1 = profile;
//     let place2 = profile;

//     place1.course = "JavaScript";
//     place2.marks = 95;

//     console.log(profile);
// }

// //3.
// {
//     let profile = {
//         name: "Aman",
//         marks: 75
//     };

//     let ref1 = profile;
//     let ref2 = profile;

//     ref1.name = "Shivam";
//     ref2.marks = 90;

//     console.log(profile);
// }

// //4.
// {
//     let mainProfile = {
//         name: "Shivam",
//         marks: 80
//     };

//     let resultDisplay = mainProfile;

//     resultDisplay.marks = 98;

//     console.log(mainProfile);

//     // Both variables refer to the same object in memory.
// }


// // SECTION 6: ARRAYS BEHAVE THE SAME WAY

// //1.
// {
//     let arr1 = [10, 20, 30];
//     let arr2 = arr1;

//     arr2.push(40);

//     console.log(arr1);
//     console.log(arr2);

//     // Arrays are reference types in JavaScript.
// }

// //2.
// {
//     let arr1 = [10, 20, 30];
//     let arr2 = arr1;

//     arr2[0] = 100;

//     console.log(arr1);
//     // Both variables refer to the same array.
// }

// //3.
// {
//     let arr1 = [1, 2, 3];
//     let arr2 = arr1;

//     arr1.push(4);
//     arr2.pop();

//     console.log(arr1);
//     console.log(arr2);

//     // Only one array exists in memory.
// }

// //4.
// {
//     let arr1 = [10, 20, 30];
//     let arr2 = arr1;

//     arr1[0] = 100;
//     arr2.push(40);

//     console.log(arr1);
// }


// // SECTION 7: HOW TO TRULY COPY AN OBJECT

// //1.
// {
//     let student1 = { name: "Shivam", marks: 85 };

//     let student2 = {
//         name: student1.name,
//         marks: student1.marks
//     };

//     student2.marks = 95;

//     console.log(student1);
//     console.log(student2);
// }

// //2.
// {
//     let original = {
//         name: "Rahul",
//         age: 19,
//         course: "JavaScript"
//     };

//     let copy = {
//         name: original.name,
//         age: original.age,
//         course: original.course
//     };

//     copy.name = "Shivam";
//     copy.age = 20;

//     console.log(original);
//     console.log(copy);
// }

// //3.
// {
//     let student = { name: "Aman", marks: 80 };

//     // Reference copy
//     let refCopy = student;
//     refCopy.marks = 90;

//     console.log(student);

//     // Independent manual copy
//     let manualCopy = {
//         name: student.name,
//         marks: student.marks
//     };

//     manualCopy.marks = 100;

//     console.log(student);
//     console.log(manualCopy);
// }

// //4.
// {
//     function copyObject(obj) {
//         return {
//             name: obj.name,
//             marks: obj.marks
//         };
//     }

//     let student = { name: "Shivam", marks: 85 };

//     let newStudent = copyObject(student);
//     newStudent.marks = 100;

//     console.log(student);
//     console.log(newStudent);
// }


// // SECTION 9: COMMON MISTAKES


// //1.
// {
//     let a = { name: "Rahul", marks: 80 };
//     let b = a;

//     b.marks = 95;

//     console.log("Reference Copy:");
//     console.log(a);
//     console.log(b);

//     // Correct independent copy
//     let c = {
//         name: a.name,
//         marks: a.marks
//     };

//     c.marks = 100;

//     console.log("Independent Copy:");
//     console.log(a);
//     console.log(c);
// }

// //2.
// {
//     let arr1 = [10, 20, 30];
//     let arr2 = arr1;

//     arr2.push(40);

//     console.log("Reference Copy:");
//     console.log(arr1);

//     // Independent array copy using push()
//     let arr3 = [];

//     for (let i = 0; i < arr1.length; i++) {
//         arr3.push(arr1[i]);
//     }

//     arr3.push(50);

//     console.log("Original Array:", arr1);
//     console.log("Copied Array:", arr3);
// }

// //3.
// {
//     let obj1 = { name: "Shivam", age: 19 };
//     let obj2 = { name: "Shivam", age: 19 };

//     console.log(obj1 === obj2);

//     // False because both objects have different memory references.
// }

// //4.
// {
//     function updateStudent(student) {
//         student.marks = 100;
//     }

//     let student = {
//         name: "Shivam",
//         marks: 80
//     };

//     updateStudent(student);

//     console.log(student);

//     // The function receives a reference to the same object.
//     // Therefore, changes are visible outside the function.
// }



// // ==========================================
// // SECTION 1: REFERENCE DATATYPE & VALUE DATATYPE
// // ==========================================

// //1
// {
//     let score = 85;
//     let newScore = score;
//     newScore = 95;

//     console.log(score);    // 85
//     console.log(newScore); // 95
// }

// //2
// {
//     let student = { name: "Chetan", age: 21 };
//     let temp = student;
//     temp.name = "Rahul";

//     console.log(student); // { name: "Rahul", age: 21 }
//     console.log(temp);    // { name: "Rahul", age: 21 }
// }

// //3
// {
//     let marks = [70, 80, 90];
//     let copyMarks = marks;
//     copyMarks.push(95);

//     console.log(marks);     // [70, 80, 90, 95]
//     console.log(copyMarks); // [70, 80, 90, 95]
// }

// //4
// {
//     let city = "Pune";
//     let newCity = city;
//     newCity = "Mumbai";

//     console.log(city);    // Pune
//     console.log(newCity); // Mumbai
// }

// //5
// // Output: 40, 60
// // Number is a primitive datatype, so b gets an independent value.
// {
//     var a = 40;
//     var b = a;
//     b = 60;
//     console.log(a); // 40
//     console.log(b); // 60
// }

// //6
// // Output: Sneha
// // Both variables refer to the same object.
// {
//     var obj1 = { name: "Priya" };
//     var obj2 = obj1;
//     obj2.name = "Sneha";
//     console.log(obj1.name); // Sneha
// }

// //7
// // Value datatype: A copy of the actual value is stored.
// // Example: let a = 10; let b = a;
// // Reference datatype: A reference to the same object is copied.
// // Example: let x = {name:"A"}; let y = x;


// // ==========================================
// // SECTION 2: CALL BY VALUE & CALL BY SHARING
// // ==========================================

// //1
// {
//     function updateNumber(num) {
//         num = 100;
//     }

//     let number = 50;
//     updateNumber(number);
//     console.log(number); // 50
// }

// //2
// {
//     function updateStudent(student) {
//         student.marks = 95;
//     }

//     let student = { name: "Chetan", marks: 80 };
//     updateStudent(student);
//     console.log(student); // { name: "Chetan", marks: 95 }
// }

// //3
// {
//     function addLanguage(arr) {
//         arr.push("JavaScript");
//     }

//     let languages = ["HTML", "CSS"];
//     addLanguage(languages);
//     console.log(languages); // ["HTML", "CSS", "JavaScript"]
// }

// //4
// {
//     function changeObject(obj) {
//         obj = { name: "Rahul", age: 22 };
//     }

//     let person = { name: "Chetan", age: 21 };
//     changeObject(person);
//     console.log(person); // { name: "Chetan", age: 21 }
// }

// //5
// // Output: 50
// {
//     function change(x) {
//         x = 200;
//     }

//     var num = 50;
//     change(num);
//     console.log(num); // 50
// }

// //6
// // Output: Delhi
// {
//     function update(obj) {
//         obj.city = "Delhi";
//     }

//     var person = { city: "Jaipur" };
//     update(person);
//     console.log(person.city); // Delhi
// }

// //7
// // JavaScript always passes arguments by value.
// // For objects, the copied value is a reference to the same object.
// // This is called Call by Sharing.
// // Changing an object's property affects the original object,
// // but reassigning the parameter does not change the original variable.


// // ==========================================
// // SECTION 3: IMMUTABILITY & MUTABILITY
// // ==========================================

// //1
// {
//     let user = { name: "Meera" };
//     user.name = "Ananya";
//     console.log(user); // { name: "Ananya" }
// }

// //2
// {
//     let colors = ["Red", "Blue"];
//     colors.push("Green");
//     console.log(colors); // ["Red", "Blue", "Green"]
// }

// //3
// {
//     let student = { name: "Chetan", marks: 80 };
//     Object.freeze(student);

//     student.marks = 95;
//     student.city = "Ahmedabad";

//     console.log(student); // { name: "Chetan", marks: 80 }
// }

// //4
// {
//     let numbers = [10, 20, 30];
//     Object.freeze(numbers);

//     // Frozen array ko modify karne par error aa sakta hai
//     // in strict mode. Isliye changes ko try-catch mein rakha hai.
//     try {
//         numbers.push(40);
//     } catch (error) {
//         console.log("Array is frozen");
//     }

//     try {
//         numbers[0] = 100;
//     } catch (error) {
//         console.log("Array is frozen");
//     }

//     console.log(numbers); // [10, 20, 30]
// }

// //5
// // Output: Hello
// // Strings are immutable in JavaScript.
// {
//     var str = "Hello";
//     str[0] = "h";
//     console.log(str); // Hello
// }

// //6
// // Output: { title: "JS" }
// {
//     var book = { title: "JS" };
//     Object.freeze(book);
//     book.title = "JavaScript";
//     book.pages = 300;
//     console.log(book);
// }

// //7
// // Mutable data can be changed after creation.
// // Immutable data cannot be directly changed.
// // Object.freeze() prevents adding, deleting, or changing
// // the object's existing properties (shallow freeze).


// // ==========================================
// // SECTION 4: USEFUL OBJECT BUILT-IN METHODS
// // ==========================================

// //1
// {
//     let student = {
//         name: "Chetan",
//         age: 21,
//         city: "Pune"
//     };

//     console.log(Object.keys(student));
// }

// //2
// {
//     let student = {
//         name: "Chetan",
//         age: 21,
//         city: "Pune"
//     };

//     console.log(Object.values(student));
// }

// //3
// {
//     let student = {
//         name: "Chetan",
//         age: 21,
//         city: "Pune"
//     };

//     let entries = Object.entries(student);

//     for (let i = 0; i < entries.length; i++) {
//         console.log(entries[i][0], entries[i][1]);
//     }
// }

// //4
// {
//     let obj1 = { name: "Chetan" };
//     let obj2 = { age: 21 };

//     let result = Object.assign({}, obj1, obj2);
//     console.log(result); // { name: "Chetan", age: 21 }
// }

// //5
// // Output: Tata Nexon
// {
//     var car = {
//         brand: "Tata",
//         model: "Nexon",
//         info: function() {
//             console.log(this.brand + " " + this.model);
//         }
//     };

//     car.info();
// }

// //6
// // Output: true, false
// {
//     var user = { name: "Rohan", age: 22 };
//     console.log("name" in user); // true
//     console.log("city" in user); // false
// }

// //7
// // this keyword refers to the object that calls the method.
// {
//     let student = {
//         name: "Chetan",
//         showName: function() {
//             console.log(this.name);
//         }
//     };

//     student.showName(); // Chetan
// }


// // ==========================================
// // SECTION 5: COPYING OBJECTS & ARRAYS
// // ==========================================

// //1
// {
//     let s1 = { name: "Chetan", marks: 80 };
//     let s2 = Object.assign({}, s1);

//     s2.marks = 95;

//     console.log(s1); // { name: "Chetan", marks: 80 }
//     console.log(s2); // { name: "Chetan", marks: 95 }
// }

// //2
// {
//     let student1 = { name: "Chetan", age: 21 };
//     let student2 = { ...student1 };

//     student2.name = "Rahul";

//     console.log(student1);
//     console.log(student2);
// }

// //3
// {
//     let arr1 = [10, 20, 30];
//     let arr2 = arr1.slice();

//     arr2.push(40);

//     console.log(arr1); // [10, 20, 30]
//     console.log(arr2); // [10, 20, 30, 40]
// }

// //4
// {
//     let arr1 = [10, 20, 30];
//     let arr2 = [...arr1];

//     arr2[0] = 100;

//     console.log(arr1); // [10, 20, 30]
//     console.log(arr2); // [100, 20, 30]
// }

// //5
// // Output: 10, 20
// {
//     var obj1 = { x: 10 };
//     var obj2 = Object.assign({}, obj1);

//     obj2.x = 20;

//     console.log(obj1.x); // 10
//     console.log(obj2.x); // 20
// }

// //6
// // Output: [1, 2, 3], [1, 2, 3, 4]
// {
//     var a = [1, 2, 3];
//     var b = [...a];

//     b.push(4);

//     console.log(a);
//     console.log(b);
// }

// //7
// // Assignment (=) copies the reference, not the object.
// // Object.assign() and spread operator create a new shallow copy.
// // For nested objects, shallow copies still share nested references.


// // ==========================================
// // SECTION 6: JSON
// // ==========================================

// //1
// {
//     let student = {
//         name: "Chetan",
//         age: 21,
//         city: "Pune"
//     };

//     let jsonString = JSON.stringify(student);
//     console.log(jsonString);
// }

// //2
// {
//     let jsonString = '{"name":"Chetan","age":21,"city":"Pune"}';
//     let student = JSON.parse(jsonString);

//     console.log(student.name); // Chetan
// }

// //3
// {
//     let student = { name: "Chetan", age: 21 };

//     let jsonString = JSON.stringify(student);
//     let newStudent = JSON.parse(jsonString);

//     newStudent.name = "Rahul";

//     console.log(student);    // { name: "Chetan", age: 21 }
//     console.log(newStudent); // { name: "Rahul", age: 21 }
// }

// //4
// {
//     let jsonString = '{"name":"Chetan","marks":90}';
//     let student = JSON.parse(jsonString);

//     console.log(student.marks); // 90
// }

// //5
// // Output: {"name":"Sneha","marks":91}
// {
//     var student = { name: "Sneha", marks: 91 };
//     var str = JSON.stringify(student);
//     console.log(str);
// }

// //6
// // Output: Ravi
// {
//     var jsonStr = '{"name":"Ravi","age":23}';
//     var obj = JSON.parse(jsonStr);
//     console.log(obj.name);
// }

// //7
// // JavaScript object is a data structure used in JavaScript.
// // JSON is a text format used to store and exchange data.
// // JSON supports data like strings, numbers, arrays, objects,
// // booleans and null, but it does not support functions.


// // ==========================================
// // SECTION 7: SHALLOW COPY VS DEEP COPY
// // ==========================================

// //1
// {
//     let original = {
//         name: "Chetan",
//         address: { city: "Pune" }
//     };

//     let copy = Object.assign({}, original);
//     copy.address.city = "Mumbai";

//     console.log(original); // Original city also becomes Mumbai
// }

// //2
// {
//     let original = {
//         name: "Chetan",
//         address: { city: "Pune" }
//     };

//     let copy = JSON.parse(JSON.stringify(original));
//     copy.address.city = "Mumbai";

//     console.log(original); // City remains Pune
//     console.log(copy);     // City becomes Mumbai
// }

// //3
// {
//     let original = {
//         name: "Chetan",
//         subjects: ["HTML", "CSS"]
//     };

//     let copy = Object.assign({}, original);
//     copy.subjects.push("JavaScript");

//     console.log(original.subjects);
//     // ["HTML", "CSS", "JavaScript"]
// }

// //4
// {
//     let original = {
//         name: "Chetan",
//         address: { city: "Pune" }
//     };

//     let shallow = Object.assign({}, original);
//     let deep = JSON.parse(JSON.stringify(original));

//     shallow.address.city = "Delhi";
//     deep.address.city = "Mumbai";

//     console.log(original); // City is Delhi
//     console.log(shallow);  // City is Delhi
//     console.log(deep);     // City is Mumbai
// }

// //5
// // Output: Ahmedabad
// {
//     var original = {
//         name: "Priya",
//         address: { city: "Surat" }
//     };

//     var shallow = Object.assign({}, original);
//     shallow.address.city = "Ahmedabad";

//     console.log(original.address.city); // Ahmedabad
// }

// //6
// // Output: Surat
// {
//     var original = {
//         name: "Priya",
//         address: { city: "Surat" }
//     };

//     var deep = JSON.parse(JSON.stringify(original));
//     deep.address.city = "Rajkot";

//     console.log(original.address.city); // Surat
// }

// //7
// // Shallow copy copies only the first level.
// // Nested objects are still shared.
// // Deep copy creates independent copies of nested objects too.
// // Prefer deep copy when nested data must not affect the original.


// // ==========================================
// // SECTION 8: NESTED OBJECTS & ARRAYS OF OBJECTS
// // ==========================================

// //1
// {
//     let student = {
//         name: "Chetan",
//         address: {
//             city: "Pune",
//             pincode: 411001
//         }
//     };

//     console.log(student.address.city); // Pune
// }

// //2
// {
//     let students = [
//         { name: "Chetan", marks: 85 },
//         { name: "Rahul", marks: 90 },
//         { name: "Priya", marks: 95 }
//     ];

//     console.log(students[1].name); // Rahul
// }

// //3
// {
//     let students = [
//         { name: "Chetan", marks: 85 },
//         { name: "Rahul", marks: 90 },
//         { name: "Priya", marks: 95 }
//     ];

//     students.push({ name: "Sneha", marks: 88 });
//     students[0].marks = 92;

//     console.log(students);
// }

// //4
// {
//     let batch = {
//         batchName: "JavaScript Batch",
//         students: [
//             { name: "Chetan", marks: 85 },
//             { name: "Rahul", marks: 90 }
//         ]
//     };

//     console.log(batch.students[0].name); // Chetan
// }

// //5
// // Output: Pune, Mumbai
// {
//     var student = {
//         name: "Rohan",
//         address: { city: "Pune", pincode: 411001 }
//     };

//     console.log(student.address.city); // Pune
//     student.address.city = "Mumbai";
//     console.log(student.address.city); // Mumbai
// }

// //6
// {
//     var students = [
//         { name: "Meera", marks: 88 },
//         { name: "Kabir", marks: 76 }
//     ];

//     students.push({ name: "Ananya", marks: 92 });
//     console.log(students[2].name); // Ananya
// }

// //7
// // A nested object is an object inside another object.
// // An array of objects stores multiple records together.
// // Example: A students array can store each student's name and marks.


// // SECTION 8 (ADDITIONAL): NESTED OBJECTS

// // a.1
// {
//     let book = {
//         title: "JavaScript Basics",
//         publisher: {
//             name: "ABC Publications",
//             year: 2025
//         }
//     };

//     console.log(book.publisher.name);
// }

// // a.2
// {
//     var order = {
//         orderId: 101,
//         customer: {
//             name: "Kabir",
//             address: {
//                 city: "Pune",
//                 pincode: 411001
//             }
//         }
//     };

//     order.customer.address.city = "Hyderabad";
//     order.customer.address.landmark = "City Center";

//     console.log(order);
// }

// // a.3
// {
//     var hotel = {
//         name: "Sea View",
//         location: {
//             city: "Goa",
//             pincode: 403001,
//             state: "Goa"
//         }
//     };

//     delete hotel.location.pincode;
//     console.log(hotel);
// }

// // a.4
// {
//     var movie = {
//         title: "Inception",
//         details: {
//             director: "Nolan",
//             year: 2010
//         }
//     };

//     movie.details.year = 2010;
//     movie.details.rating = 8.8;
//     console.log(movie.details);
// }

// // a.5
// // Output: Sony, undefined
// {
//     var product = {
//         id: 501,
//         info: {
//             brand: "Sony",
//             price: 45000
//         }
//     };

//     delete product.info.price;

//     console.log(product.info.brand); // Sony
//     console.log(product.info.price); // undefined
// }


// // SECTION 8 (ADDITIONAL): ARRAYS OF OBJECTS


// // b.1
// {
//     let books = [
//         { title: "Book One", price: 200 },
//         { title: "Book Two", price: 300 },
//         { title: "Book Three", price: 400 },
//         { title: "Book Four", price: 500 }
//     ];

//     console.log(books[2].title); // Book Three
// }

// // b.2
// {
//     var products = [
//         { name: "Laptop", price: 50000 },
//         { name: "Mobile", price: 20000 },
//         { name: "Tablet", price: 15000 }
//     ];

//     products.push({ name: "Keyboard", price: 3000 });
//     products[0].price = 55000;

//     console.log(products);
// }

// // b.3
// {
//     var movies = [
//         { title: "Interstellar", rating: 8.6 },
//         { title: "Inception", rating: 8.8 },
//         { title: "Tenet", rating: 7.5 },
//         { title: "Dunkirk", rating: 7.8 },
//         { title: "Gravity", rating: 8.7 }
//     ];

//     var result = movies.filter(function(movie) {
//         return movie.rating >= 8;
//     });

//     result.sort(function(a, b) {
//         return b.rating - a.rating;
//     });

//     console.log(result);
// }

// // b.4
// {
//     var cars = [
//         { brand: "Hyundai", price: 900000 },
//         { brand: "Tata", price: 750000 },
//         { brand: "Honda", price: 1100000 },
//         { brand: "Maruti", price: 650000 }
//     ];

//     cars.sort(function(a, b) {
//         return a.price - b.price;
//     });

//     console.log(cars);
// }

// // b.5
// {
//     var courses = [
//         { name: "HTML", fees: 3000 },
//         { name: "CSS", fees: 2500 },
//         { name: "JavaScript", fees: 5000 },
//         { name: "React", fees: 7000 }
//     ];

//     var total = 0;

//     for (var i = 0; i < courses.length; i++) {
//         total += courses[i].fees;
//     }

//     var average = total / courses.length;

//     console.log("Total Fees:", total);     // 17500
//     console.log("Average Fees:", average); // 4375
// }

// // b.6
// {
//     var books = [
//         { title: "Atomic Habits", price: 400 },
//         { title: "Deep Work", price: 350 }
//     ];

//     books.push({ title: "Ikigai", price: 300 });
//     books[0].price = 450;

//     console.log(books[2].title); // Ikigai
//     console.log(books[0].price); // 450
// }

// // b.7
// {
//     var orders = [
//         { id: 1, amount: 1500 },
//         { id: 2, amount: 2200 },
//         { id: 3, amount: 1800 }
//     ];

//     var result = [];

//     for (var i = 0; i < orders.length; i++) {
//         if (orders[i].amount > 1600) {
//             result.push(orders[i]);
//         }
//     }

//     console.log(result.length); 
// }


// // SECTION 8 (ADDITIONAL): OBJECTS INSIDE OBJECTS & ARRAYS

// // c.1
// {
//     let library = {
//         name: "City Library",
//         books: [
//             { title: "Book One", author: "Amit" },
//             { title: "Book Two", author: "Rahul" }
//         ]
//     };

//     console.log(library.books[1].author); // Rahul
// }

// // c.2
// {
//     var store = {
//         name: "Tech World",
//         customers: [
//             { name: "Ravi", city: "Delhi" },
//             { name: "Sneha", city: "Jaipur" },
//             { name: "Harsh", city: "Mumbai" }
//         ]
//     };

//     console.log(store.customers[1].city); // Jaipur
// }

// // c.3
// {
//     var shop = {
//         shopName: "Gadget Hub",
//         items: [
//             { name: "Mouse", price: 800 },
//             { name: "Keyboard", price: 1500 },
//             { name: "Monitor", price: 12000 }
//         ]
//     };

//     shop.items[1].price = 1800;
//     console.log(shop.items);
// }

// // c.4
// {
//     var college = {
//         name: "Code Institute",
//         batches: [
//             { id: "A1", strength: 30 },
//             { id: "B1", strength: 25 }
//         ]
//     };

//     college.batches[1].strength = 28;

//     console.log(college.batches[1].id);       // B1
//     console.log(college.batches[1].strength); // 28
// }

// // c.5
// // Output: 135
// {
//     var platform = {
//         name: "LearnHub",
//         courses: [
//             { title: "Python", duration: 40 },
//             { title: "Java", duration: 50 },
//             { title: "C++", duration: 45 }
//         ]
//     };

//     var total = 0;

//     for (var i = 0; i < platform.courses.length; i++) {
//         total += platform.courses[i].duration;
//     }

//     console.log(total); // 135
// }

// // c.6
// {
//     var products = [
//         { name: "Headphones", price: 2500 },
//         { name: "Smartwatch", price: 8000 },
//         { name: "Speaker", price: 3500 },
//         { name: "Camera", price: 22000 },
//         { name: "Powerbank", price: 1500 }
//     ];

//     var result = products.filter(function(product) {
//         return product.price < 20000;
//     });

//     result.sort(function(a, b) {
//         return a.price - b.price;
//     });

//     console.log(result);
// }

// // c.7
// {
//     var movies = [
//         { title: "Avatar", rating: 7.8 },
//         { title: "Endgame", rating: 8.4 },
//         { title: "Joker", rating: 8.4 },
//         { title: "Tenet", rating: 7.4 },
//         { title: "Dune", rating: 8.0 }
//     ];

//     movies.sort(function(a, b) {
//         return b.rating - a.rating;
//     });

//     var titles = [];

//     for (var i = 0; i < movies.length; i++) {
//         if (movies[i].rating >= 8) {
//             titles.push(movies[i].title);
//         }
//     }

//     console.log(movies);
//     console.log(titles);
// }

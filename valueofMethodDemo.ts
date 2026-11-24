
// valueOf() is a built-in method inherited from JavaScript's Object class.
// It returns the primitive value of an object.
// Syntax - object.valueof()

// Primitive number
let num1: number = 15;
let str2: string = "25";
console.log("value of num1", num1);
console.log("value of str2 ", str2);
console.log("num1 after valueof()", num1.valueOf());
console.log("type of num1 after valueOf()", typeof num1.valueOf());
console.log("str2 after valueof()", str2.valueOf());
console.log("type of str2 after valueOf()", typeof str2.valueOf());

// Object Number
let numObj: Number = new Number(40);
let strObj: String = new String("50");
console.log("numObj valueOf()", numObj);    
console.log("strObj valueOf()", strObj);  
console.log("type of numObj", typeof numObj);
console.log("type of strObj", typeof strObj);

console.log("numObj valueOf()", numObj.valueOf());    // Returns premitive value
console.log("numObj toString()", numObj.toString());  // Returns string representation
console.log("type of numObj after valueof()", typeof numObj.valueOf());
console.log("strObj valueOf()", strObj.valueOf());
console.log("type of strObj after valueof()", typeof strObj.valueOf());
let str = new String("Hello");
console.log("str valueof()", str.valueOf()); // Output: Hello
console.log("type of str after valueOf()", typeof str.valueOf()); // String

// Example with date
let date = new Date("2026-01-01");
console.log(date.valueOf()); // Output: 1767225600000

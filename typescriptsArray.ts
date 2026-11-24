// Array is a collection of multiple values stored in a single variable.
// The values can be of the same data type or different data types.
// *Arrays are declared using `[]` or the generic `Array<T>` type.
// Indexing starts from 0.
//Arrays are an ordered collection of elements.

// with out an array
let student1: string = "John";
let student2: string = "David";
let student3: string = "Smith"
console.log(student1);  // John
console.log(student2);  // David
console.log(student3);   // Smith

// With an array 
// String Array - stores only strings
var students:String[] = ["Hemanth", "Jagadeesh", "Sai"];
console.log(students);   // all data should display
console.log(students[1])  // hemanth

// Number arrray - store only number
let numbers: number[] = [10, 20, 30, 40];
console.log(numbers); // all data come
console.log(numbers[0]); // 10

// Boolean array - stores only boolean
let status1: boolean[] = [true, false, true];
console.log(status1); // true, false, true

// Any arry- it stores String, number and boooleans
var any: any[]= [100,"smith", true, 125]
console.log(any);   //
console.log("any typeof " + typeof any);
console.log(any[0]);  //100
console.log(any[4]); // undefined

// mixed array - stored diff types of values using union types
let data: (string | number)[] = [
    "John",
    25,
    "David",
    30,
    true
];
console.log(data);  // john 25, david, 30
console.log(data[4]);    //true

// Array of generic syntax - arrays using Array<T> syntax. T represent data type
let numbers1: Array<number> = [10, 20, 30];
let names: Array<string | boolean> = ["John", true, "David", false];
console.log(numbers1);  //10, 20 30
console.log(numbers1[1]);  //20
console.log(numbers[5])  // undefined
console.log(names);  // john, true, david, false

// Readonly Array  -- 
let details : readonly any[] =["Shankar", 13-1, "Bangalore"]
console.log(details); //Shankar, 13/1, Bangalore
console.log("Details typeof ", typeof details);
details.push(542001);  // push means add the data but 

// MUltidimentional Array - Array containing another array
var num: number[][] = [[10,20,30],[40,50,60],[70,80]]
console.log(num);
console.log(num[0][1]);  //20
console.log(num[1][2]);  //60
console.log(num[2][2]);  //undefined



// Method      -- Purpose
// push() -- Add element at the end
// pop() --  Remove last element
// unshift() -- Add element at the beginning
// shift() --  Remove first element
// map() --  Transform each element
// filter() --  Filter elements based on condition
// find()  --  Find first matching element
// forEach()  --Iterate through elements
// reduce() --Calculate a single result
// includes() --Check whether an element exists
// slice() --Extract a portion without modifying original
// splice()  -- Add or remove elements in original array
// sort()   --  Sort elements


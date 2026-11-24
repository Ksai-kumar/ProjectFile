//Artimatic Operators - +, -, *, %, /
let a: number = 8;
let b: number = 2;

let a1: number = a + b;  //10
let a2: number = a - b;  //
let a3: number = a * b;
let a4: number = a / b;
let a5: number = a % b;

console.log("a1 value is", a1)
console.log("a2 value is", a2)
console.log("a3 value is", a3)
console.log("a4 value is", a4)
console.log("a5 value is", a5)

// Assignment Operators -- =, +=, -=, *=, /=, %=
 let c: number = 15;
 let C1 = c+=15;  //30
 let C2 = c-=10;  //
 let C3 = c*=3;
 let C4 = c/=4;
 let C5 = c%=5;
 console.log("C1 vaue is", C1);
 console.log("C2 vaue is", C2);
 console.log("C3 vaue is", C3);
 console.log("C4 vaue is", C4);
 console.log("C5 vaue is", C5);
 
// Comparision Operators  --  ==, ===, >, <, <=, >=,!=, !==
let b1: number = 15;
let b2: number = 20;

let b4= b1==b2;
let b5= b1===b2;
let b6= b1!=b2;
let b7= b1!==b2;
let b8= b1>=b2;
let b9= b1<=b2;
let b10= b1>b2;
let b11= b1<b2;
console.log("B4 value is", b4)
console.log("B5 value is", b5)
console.log("B6 value is", b6)
console.log("B7 value is", b7)
console.log("B8 value is", b8)
console.log("B9 value is", b9)
console.log("B10 value is", b10)
console.log("B11 value is", b11)

// comparision of numbers ad string
let d: string ="15";  
console.log("d == b1", d == b1); // true 
console.log("d === b1", d === b1);  //false
let e: number =15;  
console.log("d == b1", e == b1); // true 
console.log("d === b1", e === b1); 
/* == operator is called the Equality Operator.
    It compares two values.
    It does not strictly check their data types.

    === operator is called the Strict Equality Operator.
    It compares both values and data types and its must be same.
*/

//Logical operators  -- &, ||, !
var t: boolean = true;
var f: boolean = false;
var Q10: boolean = t && t;
var Q11: boolean = t && f;
var Q12: boolean = t || f;
var Q13: boolean = !f;
console.log( "Q10 value is", Q10);
console.log( "Q11 value is", Q11);
console.log( "Q12 value is", Q12);
console.log( "Q13 value is", Q13);
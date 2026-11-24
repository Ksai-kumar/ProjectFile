
//  Loop statements -- used to execute a block of code repeatedly as long as a condition is true

// //for  --  Repeats code a fixed number of times
// for (let i = 3; i <= 10; i++) {
//     console.log(i);
// }

// //while  --  Repeats while a condition is true
// let i1 = 2;
// while (i1 <= 7) {
//     console.log("Value", i1);
//     i1++;
// }

//do...while -- Executes the code at least once before checking the condition
let l = 9;
do {
    console.log(l);
    l--;
} while (l >= 4);

// // for...in  -- Iterates over object keys
// let student = { name: "John", age: 20 };
// for (let key in student) {
//     console.log(key, student[key as keyof typeof student]);
// }

// // for...of -- Iterates over iterable values
// let numbers = [10, 20, 30];

// for (let num of numbers) {
//     console.log(num);
// }

// let name1: string = "John";
// for (let char of name1) {
//     console.log(char);
// }

// output willl come same line
let result = "";
for (let s = 1; s <= 5; s++) {
    result += s + " ";
}
console.log(result);
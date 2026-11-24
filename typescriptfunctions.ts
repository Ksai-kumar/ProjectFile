// function is a reusable block of code that performs a particular task
// Function declaration defines function using the Function Keyword

// function  named funtions
function great(name: string, Location: string) {
        console.log('Hello, $(name)!');
        console.log('I am from, $(Location)!' );
}
great("Sam", "Chennai");

// Fction without parameter
function Hi() {
    console.log('Hi');
}
Hi();

// Funcion with parameters
function addnumbers(a: number, b: number){
    let c=a+b;
    console.log(c);
}
addnumbers(10,25);

//function without parameter and with return type
function getcurrentyear(): number {
    return new Date(),getcurrentyear();
    return new Date().getFullYear();
    return new Date().getDate()
    return new Date().getDay()
    return new Date().getHours()
    return new Date().getMinutes()
    return new Date().getUTCDate()
    //return new Date().getVarDate();
}
// Arrow functions provide a shorter syntax.
const multiplify=(num1:number, num2:number) => {
    return(num1*num2);
}
console.log(multiplify(12,4));

//Arrow function with parameter and return type
const subtract = (a: number, b: number): number => {
    return a - b;
};
console.log(subtract(20, 10)); // 10

//Optional Parameter  - defined using ?
function greet(name: string, age?: number): void {
    console.log(name, age);
}
greet("John");
greet("John", 25);

// Defaul parameters
function welcome(name: string = "Guest", hey=String): void {
    console.log("Welcome " + name);
    console.log(`${hey}, ${name}`);
}
welcome();       // Welcome Guest
welcome("Alex"); // Welecome Alex
welcome("hello");

// function with rest parameters
function sumAll(...numbers: number[]): number {
    return numbers.reduce((acc, curr) => acc + curr,0)
}
console.log('Sum of all numbers',(2+4+5+6+9));
console.log(`Sum the data: ${sumAll(1, 2, 3, 4, 5)}`);
console.log('Sum the data: $(sumAll(1,2,3,4,5)')

//Arrow Function with Rest parameters multiple types:
//Rest parameters dont restrict the number of values that you can pass to a function.

let findElements=(...elements: (number | string) []): number=> {

    return elements.length;
}
console.log(findElements(3,"john", 2, 1, "scott")); //5
console.log(findElements (10,20,30,40,50,60,70)); //7
console.log(findElements("abc", "xyz")); //2

// Built in datatypes in a typescript number, string, boolean, null, undefined
/*let num:number = 10;
let str: string = "helllo, Typescript";
let bool: boolean = true;
let n: null = null;
let u: undefined = undefined;

// void type is used to indicate that a function does not return a value
function logMessage(message: string): void{
    console.log(message)
    }
logMessage("This is a log message");
let a1: any ="Hello, any!";
let obj: object= { name:"John", age: 30 }
console.log("num value", num);
console.log("str value", str);
console.log("bool value", bool);
console.log("n value", n);
console.log("u value", u);
console.log("a1 value", a1);
console.log("obj value", obj);
console.log("Type of num", typeof num);
console.log("Type of str", typeof str);
console.log("Type of bool", typeof bool);
console.log("Type of n", typeof n);
console.log("Type of u", typeof u);
console.log("Type of a1", typeof a1);
console.log("Type of obj", typeof obj);
console.log("Type of logMessage", typeof logMessage);
console.log("obj name", obj["name"]);
console.log("obj age", obj["age"]);
*/
console.log("Type of ", typeof"hello");
console.log("Type of ", typeof"10");
console.log("Type of ", typeof{ name:"John", age: 30 });
console.log("Type of ", typeof null);
console.log("Type of ", typeof undefined);

let username: string|undefined;
console.log("username value", username);
username = "Kumar";
console.log("username value afer giving", username);

function greet():void{
    console.log("hello, welcome to typescript!");

}

let result = greet();
console.log("result value", result); // this will print 'undefined'

// strings in backticks are called template literals
let name1: string = "Nani";
let age: number = 20;
let greeting: string = `Hello, my name is ${name1} and i am ${age} years old`;
console.log(greeting);

// userdefined datatypes in typescript
// enum, tuple, array, interface, class, type alias
enum Color {
    Red,
    white,
    Blue
}
let c1= Color.Blue;
console.log("Color value", c1);

// Array is a collection of values of the same or mixed data types
let arr: number[]=[1, 2, 3 , 4]
console.log("Array value", arr)
let str1: string[]=["Sun", "Moon", "Light"]
console.log("Value of Str1", str1)

// Tuple is an array with a fixed length and predefined types for each position
let tuple: [string, number] = ["Kumar", 24];
console.log("Tuple value", tuple)

//class is a bluprint for creating an object with properties and methonds
class Person {
    name: string;

    constructor(name: string) {
        this.name = name;  // this keyword is refes currect project od the class
    }
    getname(): void {
        console.log(`Hello, My name is ${this.name}`)
    }
}
let name2: Person = new Person("Ram");
name2.getname();

// Interface
interface Rectangle {
  height: number,
  width: number
};
const rectangle: Rectangle = { height: 20, width: 10 };

console.log(rectangle);
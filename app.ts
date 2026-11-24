import {add, subtract, multiply, divide} from './calculator';
import {PI , companyName, version} from './calculator';
import { Employee } from './employee';

let data1: number =20;
let data2: number =15;

console.log(`Addition: ${add(data1, data2)}`);
console.log(`Subtraction: ${subtract(data1, data2)}`);
console.log(`Multiplication: ${multiply(data1, data2)}`);
console.log(`Division: ${divide(data1, data2)}`);


// call the variables
console.log(`PI: ${PI}`);
console.log(`Comapany Name: ${companyName}`)
console.log(`version: ${version}`);

//creating objects of emplayee class
let employee1= new Employee("John",125000, 30, "IT");
// console.log(`Employee Name: ${employee1.name}`);
// console.log(`Employee Age: ${employee1.age}`);
// console.log(`Employee Position: ${employee1.position}`);
console.log(`Employee Name: ${employee1.getName()}`);
console.log(`Employee Salary: ${employee1.getSalary()}`);
console.log(`Employee Id: ${employee1.getId()}`);
console.log(`Employee Deportment: ${employee1.getDeportment}`);
employee1.displayInf();


// Access static member of the class
console.log(`Company Name (static): ${Employee.companyName}`);
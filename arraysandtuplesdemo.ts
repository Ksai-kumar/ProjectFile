// Array declaration
let arr1: number[] = [1,2,3,4,5];
let arr2: Array<string> = ["a", "s", "f", "e"]
let arr3: (number | Boolean)[] =[10,true, 20, false];

//iterate array using traditional for loop
for (let z: number = 0; z < arr1.length; z++) {
    console.log(arr1[z]);
}

//iterate array using for of loop
for (let num of arr1) {
    console.log(num);
}

//iterae array using for in loop
for (let index in arr2) {
    console.log(arr2[index]);
}

//tuples declaration
let user: [string, number] = ["John", 25];
//let user1: [string, number] = [12,"Sam"]; // invalid
let employee: [number, string, boolean] = [101, "John", true];
// iterate tuple using traditional of loop
for (let i: number = 0; i < user.length; i++) {
    console.log(user[i]);
}

//iterate tuple using for in loop
for (let details in user) {
    console.log(details);
}

//tuple with methods
//push method can be used to add element
user.push(2);
console.log("user after push", user)
// pop method used to remove the last element 
user.pop();
console.log("user afte pop", user)

// shift method used to remove the first element 
employee.shift();
console.log("emplayee after shift", employee);

// update the value of the tuple element
user[1] = 3;
console.log("user after update ", user);

// pass array as an argument to a function

function searchElement(arr: number[], element: number): boolean {
    for (let i: number =0; i< arr.length; i++) {
        if (arr[i] === element) {

        }
    }
    return false;
}


//var let const
var a:number = 10;
let b:number = 15;
const c:number = 20;

console.log("a value is",a);
console.log("b value is", b);
console.log("c value is", c)

// re-declaration is possible only in var
var a:number= 15;
console.log("a value after re-declaration",a);

//let b:number = 20; // not allowed
//const c:number = 25;  // not allowed

// Re-assignment is possible in Var, let and not possible in Cosnt
a=20;
b=25;
//c=30;  

//scope of var , let and const
function testScope(){
    if(true) {
        var e:number = 25;
        let f:number = 30;
        const g:number = 35;

        console.log("Inside if block - e value",e);
        console.log("Inside if block - f value",f);
        console.log("Inside if block - g value",g);
    }
    console.log("Outside if block - e value",e); // accessable
    //console.log("Outside if block - f value",f); // this will get an error because f is block scoped
    //console.log("Outside if block - g value",g); // this will get an error because g is block scoped
}

testScope(); // call the functiona name then only it will execute

// Hoisting of var, let and const
console.log("hoisting of var - i value",i); // undefined
var i: number =50;
//console.log("hoisting of let - j value",j);
let j: number =50;
//console.log("hoisting of const - k value",k); 
const k: number =50;

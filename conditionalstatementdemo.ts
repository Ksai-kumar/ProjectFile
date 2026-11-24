// conditional Statements --  if, if else,  else if,  nested if

// if statement --executes a block of code only when the given condition is true
let age1: number = 20;
if (age1 >= 20) {
    console.log("You are eligible to vote");
}

// if else statement -- executes one block when the condition is true 
// and another block when the condition is false.
let password: string = "12345";
if (password === "12345") {
    console.log("Login successful");
} else {
    console.log("Invalid password");
}

// if...else if...else statement -- This statement is used to check multiple conditions.
//If the first condition is false, TypeScript checks the next condition. 
// It continues until it finds a true condition or reaches the final else.
let scorecard: number=89;
if(scorecard>=90){
    console.log("Grade A")
}
else if(scorecard>=80){
    console.log("Grade B")
}
else if(scorecard>=70){
    console.log("Grade C")
}
else  {
    console.log("Fail")
}

// nested if means  if statement inside another if statement
let UName: string = "admin";
let pwd: string = "admin123";

if (UName === "admin") {

    if (pwd === "admin123") {
        console.log("Login successful");
    } else {
        console.log("Incorrect password");
    }
} else {
    console.log("Incorrect username");
}

// Switch statement is used when you want to compare one expression against multiple values
// Break  used to sop the execution once a case matches
// Default is optional and runs  when no case matches
let day: number = 4;
switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    default:
        console.log("Invalid day");
}
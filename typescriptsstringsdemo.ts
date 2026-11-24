// String  is sequence of char values and also considered as an object. 
// It is a type of primitive data type that is used to store text data.

let str1: string ="Hello krishna";
console.log("str: ", str1);
console.log("Type of str: " + typeof str1);
//CharAt() method
console.log("str1.charAt(3): " +str1.charAt(3));
//charcodeAt() method
console.log("str1.charCodeAt(3): " +str1.charCodeAt(9));

//concat() method 
let str2= "how are you";
console.log("str1 concat(str2): ", str1.concat( str2));
// includes() method
console.log("str1.includes():  " +str1.includes("ell"));
console.log("str1.includes(): " +str1.includes("hi"));
//Startwith() method
console.log("str2 is startwith: "+ str2.startsWith("are"));
//endwith() method
console.log("str2 is endwith : " +str2.endsWith("you"));
//indexOf() mehod
console.log("str1.indexOf : " +str1.indexOf("o"))
//lastindexOf() method
console.log("str1.lastindexsOf: " +str1.lastIndexOf("l"))
//length property
console.log("str1.length: " +str1.length);
//replace()  - replace old value to new value
console.log("str1.replace('krishna', 'typescript'): " +str1.replace('krishna', 'typescript'))
//replaceAll()
console.log("str1.replaceAll('o','f') : " +str1.replaceAll('o','f'));
//split(separator)	Splits the string into an array.
console.log("str1.split(","): " +str1.split(","))

//padStart() method
console.log("str1 padStart to length 20 with '*'" +str1.padStart(20,'@'));
//padEnd(targetLength, padString)	Pads the string at the end to reach the target length.
console.log("str1 padEnd to length 20 with '*'" +str1.padEnd(20,'@'));

//toUppercase() method
console.log("str1 toUpperCase", str1.toUpperCase());
//toLowercase() method
console.log("str1 toLowerCase", str1.toLowerCase());

//substring()  method
console.log("str1 substring(0,5)", str1.substring(0,5))
// slice(start, end) -- Extracts part of the string
console.log("str1.slice(1, 6): " +str1.slice(1, 6))
console.log("str1.slice(-6): " +str1.slice(-6));
//trim() method
let str3: string = "   Hello Dear  ";
console.log("str3 trim ", str3.trim());
//trimStart() method
console.log("str3 trimStart ", str3.trimStart());
//trimEnd() method
console.log("str3 trimEnd ", str3.trimEnd());
//valueOf() method
console.log("Str2 valueOf ", str2.valueOf());
//toString() method
console.log("Str2 toString ", str2.toString());
//match() method
console.log("str1 Match 'hello'", str1.match("hello"));
//search() method
console.log("str search 'are'", str2.search("are"))

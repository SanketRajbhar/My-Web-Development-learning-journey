// var, let and const


var age; // declaration -> box created without value
age = 24 // initialization -> box mai value de di
var age = 22 // both together declaration and initialization
console.log(age);


var age = 23;
console.log(age)
var age = 24; // re-declaration allowed
age = 26 // updation allowed
console.log(age)

let name = "sanket";
console.log(name);
// let name = "rajbhar"; // re-declaration not allowed 
name = "sanket" // updation allowd
console.log(name);


const aadharCard = 9879862345689;
console.log(aadharCard);
// const aadharCard = 74656354463;  // re-declaration not allowed
aadharCard = 62546246464; // updation not allowed
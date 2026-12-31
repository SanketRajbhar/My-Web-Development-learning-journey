let studentName = "sanket";
let rollNumber = 295;
let mathMarks = 85;
let scienceMarks = 78;
let englishMarks = 92;

let result;
let total = mathMarks + scienceMarks + englishMarks;
let Percentage = (total / 300) * 100;
let grade;

if (Percentage >= 90 && Percentage <= 100) {
    grade = "a";
} else if (Percentage >= 80 && Percentage <= 89) {
    grade = "b";
} else if (Percentage >= 70 && Percentage <= 79) {
    grade = "c";
} else if (Percentage >= 60 && Percentage <= 69) {
    grade = "d";
} else if (Percentage >= 40 && Percentage <= 59) {
    grade = "e";
} else {
    grade = "fail";
}

if (Percentage >= 40) {
    result = "pass";
} else {
    result = "fail"
}

console.log(`Name : ${studentName}       
Roll No : ${rollNumber}    
Math : ${mathMarks}     
Science : ${scienceMarks}    
English : ${englishMarks}    
Total : ${total} 
Percentage : ${Percentage} 
Grade : ${grade}       
Result : ${result}      
`);
// total marks

// let alokMarks = 46 + 56 + 23;
// let addiMarks = 24 + 24 + 42;
// let karan = 54 + 23 + 65;
// let anu = 54 + 52 + 23;

// function totalMarks(studentName, mathMarks, scienceMarks, sanskritMarks) {
//     console.log(`${studentName} total marks :`, mathMarks + scienceMarks + sanskritMarks);
// }

// // totalMarks("Alok", 46, 56, 23)
// // totalMarks("Addi", 24, 24, 42)
// // totalMarks("Karan", 54, 23, 65)
// // totalMarks("Anu", 54, 52, 23)



// productPrice 

// // let productPrice = 3000;
// // let discountAmount = 3000 * 50 / 100;
// // let deliveryCharge = 50;
// // let totalAmount = productPrice - discountAmount + deliveryCharge

// function totalAmount(productPrice, discountAmount, deliveryCharge) {
//     console.log(`total amount :`, productPrice - discountAmount + deliveryCharge);
// }

// totalAmount(4900, 70, 40)




// greetingMessage

// function greetingMessage(userName = "guest") {
//     console.log(`hello ${userName}`);
// }

// greetingMessage("sanket")


// function greetingMsg(userName = "Guest", greetings = "Hii"){
//     // console.log(`${greetings}, ${userName}`);
//     console.log(`${greetings}, ${userName}`);
//     // console.log(greetings + " " +userName );
// }

// greetingMsg("Priyanshu")
// greetingMsg("Anshika" )
// greetingMsg("Satyam" , "Ki hal hai" )
// greetingMsg("Saif")



// Calculator

// function calculator(num1, num2, operator) {
//     switch (operator) {
//         case "+":
//             console.log(`${num1} ${operator} ${num2} =`, num1 + num2);
//             break;
//         case "-":
//             console.log(`${num1} ${operator} ${num2} =`, num1 - num2);
//     }
// }

// calculator(4 , 5 , "-")


// practice

// function demoCalculator(num1, num2, operator) {
//     switch (operator) {
//         case "+":
//             console.log(`${num1} ${operator} ${num2} = `, num1 + num2);
//             break;
//         case "-":
//             console.log(`${num1} ${operator} ${num2} = `, num1 - num2);
//             break;
//         case "/":
//             console.log(`${num1} ${operator} ${num2} = `, num1 / num2);
//             break;
//         case "*":
//             console.log(`${num1} ${operator} ${num2} = `, num1 * num2);
//             break;
//     }
// }

// demoCalculator(4, 2, "*")





// function totalMarks(mathMarks, scienceMarks, sanskritMarks) {
//     return mathMarks + scienceMarks + sanskritMarks;
// }

// function calPercentage(studentName, mathMarks, scienceMarks, sanskritMarks) {
//     let total = totalMarks(mathMarks, scienceMarks, sanskritMarks);
//     let percentage = (total / 300) * 100
//     console.log(`${studentName} percentage : ${percentage}`);
//     // return percentage
// }

// // calPercentage("alok", 46, 55, 23)
// let percentage = calPercentage("Alok", 46, 56, 23)
// console.log(percentage);



// totalMarks("Alok", 46, 56, 23)
// totalMarks("Addi", 24, 24, 42)
// totalMarks("Karan", 54, 23, 65)
// totalMarks("Anu", 54, 52, 23)


// // function declaration (here you can use before declaration because of hoisting)
// fun1()
// function fun1() {
//     console.log("function declaration ");
// }


// // Function Expression (it gives error you can't use before initialization in function expression )
// let add = function (num1, num2) {
//     return num1 + num2
// }

// let result = add(5, 7)
// // console.log(result);
// // ya
// console.log(add(5, 7));



// arrow function

// // syntax 1
// let add = num1 => num1 + 4;

// // syntax 2
// let add = (num1, num2) => num1 + num2;

// // synatax 3
// let add = (num1, num2) => {
//     // something
//     // something
//     return num1 + num2
// };



// after array class


function totalMarks(mathMarks, scienceMarks, sanskritMarks) {
    return mathMarks + scienceMarks + sanskritMarks;
}


function calPercentage(studentName, mathMarks, scienceMarks, sanskritMarks) {
    let total = totalMarks(mathMarks, scienceMarks, sanskritMarks);
    let percentage = (total / 300) * 100
    console.log(`${studentName} percentage : ${percentage}`);
    // return percentage
}

let students = [
    ["Alok", 46, 56, 23],
    ["Addi", 24, 24, 42],
    ["Karan", 54, 23, 65],
    ["Anu", 54, 52, 23]
]

for (let i = 0; i < students.length; i++) {
    calPercentage(students[i][0], students[i][1], students[i][2], students[i][3])
}


// fun1()
// function fun1(){
//     console.log("function declaration");
// }

// console.log(add(5, 7));

// let add = function (num1, num2) {
//     return num1 + num2
// }



// 20. Simple Calculator 
// Take: 
// ● First number 
// ● Second number 
// ● Operator 
// Supported operators: 
// + - 
// * 
// / 
// % 
// Use switch-case. 
// Example: 
// First number: 20 
// Second number: 5 
// Operator: * 
// Output: 100


let firstNumber = 20;
let secondNumber = 5;
let operator = "*"
let output;

switch (operator) {
    case "+":
        output = firstNumber + secondNumber;
        break;
    case "-":
        output = firstNumber - secondNumber;
        break;
    case "*":
        output = firstNumber * secondNumber;
        break;
    case "/":
        if (secondNumber === 0) {
            output = "Error: Cannot divide by zero";
        } else {

            output = firstNumber / secondNumber;
        }
        break;
    case "%":
        if (secondNumber === 0) {
            output = "Error: Cannot modulo by zero";
        } else {
            output = firstNumber % secondNumber;
        }
        break;
    default:
        output = "invalid oprator"
}

console.log(`First Number : ${firstNumber}
Second Number : ${secondNumber}
Oprator : ${operator}
Output : ${output}
    `);
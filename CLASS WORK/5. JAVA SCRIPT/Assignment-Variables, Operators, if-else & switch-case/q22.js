let userChoice = 1;
let firstNumber = 20;
let secondNumber = 5;
let output;

switch (userChoice) {
    case 1:
        output = firstNumber + secondNumber;
        break;
    case 2:
        output = firstNumber - secondNumber;
        break;
    case 3:
        output = firstNumber * secondNumber;
        break;
    case 4:
        if (secondNumber === 0) {
            output = "Error: Cannot divide by zero";
        } else {

            output = firstNumber / secondNumber;
        }
        break;
    case 5:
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
User Choice : ${userChoice}
Output : ${output}
    `);
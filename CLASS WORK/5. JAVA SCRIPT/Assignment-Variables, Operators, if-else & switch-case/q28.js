let balance = 235;
let withdrawAmmount = 200;
let deposit = 300;
let choice = 3;

switch (choice) {
    case 1:
        console.log("current balance", balance);
        break;
    case 2:
        if (deposit > 0) {
            balance += deposit
            console.log("Money deposited successfully");
            console.log("new balance :", balance);
        } else {
            console.log("Invalid deposit ammount");
        }
        break;
    case 3:
        if (withdrawAmmount <= 0) {
            console.log("Invalid withdraw ammount");
        } else if (withdrawAmmount > balance) {
            console.log("Insufficient Balance");
        } else {
            balance -= withdrawAmmount
            console.log("Money withdraw successfully");
            console.log("remain balance:", balance);
        }
        break;
    case 4:
        console.log("Money deposited successfully");
        break;
    default:
        console.log("Invalid choice");
}
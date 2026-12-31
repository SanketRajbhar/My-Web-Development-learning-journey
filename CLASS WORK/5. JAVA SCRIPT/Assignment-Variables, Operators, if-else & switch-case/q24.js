let balance = 10000;
let withdrawAmount = 3000;

let withdrawalStatus;
let RemainingBalance;

if (withdrawAmount > 0 && withdrawAmount <= balance) {
    withdrawalStatus = "Withdrawal successful"
    RemainingBalance = balance - withdrawAmount
} else {
    withdrawalStatus = "There's no money in your bank acc, please check your balance"
    RemainingBalance = balance
}
console.log(`Withdrawal Status : ${withdrawalStatus}
   Remaining Balance : ${RemainingBalance}
    `);
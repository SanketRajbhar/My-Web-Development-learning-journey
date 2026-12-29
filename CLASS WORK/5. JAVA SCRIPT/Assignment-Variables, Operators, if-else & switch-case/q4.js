let ProductPrice = 1000;
let Quantity = 2;

let originalBill = ProductPrice * Quantity
let discountAmount = originalBill * 10 / 100
let FinalBil = originalBill - discountAmount

console.log("originalBill :", originalBill);
console.log("discountAmount :", discountAmount);
console.log("discountAmount :", FinalBil);
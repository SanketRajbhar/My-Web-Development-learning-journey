let unitUsed = 201
let bill;

// code a 

if (unitUsed > 0 && unitUsed <= 100) {
    console.log("total unit used :", unitUsed, " and total bill :", unitUsed * 5);
} else if (unitUsed >= 101 && unitUsed <= 200) {
    console.log("total unit used :", unitUsed, " and total bill :", unitUsed * 7);
} else {
    console.log("total unit used :", unitUsed, " and total bill :", unitUsed * 10);
}

// code b (righ code)

if (unitUsed > 0 && unitUsed <= 100) {
    bill = unitUsed * 5;
} else if (unitUsed >= 101 && unitUsed <= 200) {
    bill = (100 * 5) + ((unitUsed - 100) * 7)
} else {
    bill = (100 * 5) + (100 * 7) + ((unitUsed - 200) * 10);
}
console.log("total unit used :", unitUsed, " and total bill :", bill);

// code c

if (unitUsed <= 100) {
    bill = unitUsed * 5;
} else if (unitUsed <= 200) {
    bill = unitUsed * 7;
} else {
    bill = (100 * 5) + (100 * 7) + ((unitUsed - 200) * 10);
}

console.log("Bill", bill);
let unitUsed = 201

if (unitUsed > 0 && unitUsed <= 100) {
    console.log("total unit used :", unitUsed, " and total bill :", unitUsed * 5);
} else if (unitUsed >= 101 && unitUsed <= 200) {
    console.log("total unit used :", unitUsed, " and total bill :", unitUsed * 7);
} else {
    console.log("total unit used :", unitUsed, " and total bill :", unitUsed * 10);
}
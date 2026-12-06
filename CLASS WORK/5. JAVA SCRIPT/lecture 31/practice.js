// let acRepaiCharge = 799 + 200 + 400
// let refrigeratoRepaiCharge = 499 + 240 + 100
// let microWaveRepaiCharge = 899 + 500 + 300
// let washingMachinRepaiCharge = 999 + 800 + 200

function RepaiCharge(serviceName, charge, gst, labourCharge) {
    console.log(`${serviceName} total bill : `, charge + gst + labourCharge)
}

RepaiCharge("acRepaiCharge", 799, 200, 400)
RepaiCharge("refrigeratoRepaiCharge", 499, 240, 100)
RepaiCharge("microWaveRepaiCharge", 899, 500, 300)
RepaiCharge("washingMachinRepaiCharge", 999, 800, 200)


let num = 10
for (i = 1; i <= num; i++) {
    console.log(i);


}
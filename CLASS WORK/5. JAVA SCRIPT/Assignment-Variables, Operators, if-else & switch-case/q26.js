let choice = 4;
let quantity = 3;
let price;

switch (choice) {
    case 1:
        price = 150;
        console.log("burger Selected");
        break;
    case 2:
        price = 250;
        console.log("Pizza Selected");
        break;
    case 3:
        price = 180;
        console.log("Pasta Selected");
        break;
    case 4:
        price = 120;
        console.log("Sandwich Selected");
        break;
}
if (choice >= 1 && choice <= 4 && quantity > 0) {
    let total = price * quantity
    console.log("total", total);
} else {
    console.log("Invalid choice or quantity");
}
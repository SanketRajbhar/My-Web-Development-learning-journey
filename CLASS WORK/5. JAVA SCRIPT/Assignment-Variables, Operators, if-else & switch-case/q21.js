let monthNumber = 221;
let monthName;

switch (monthNumber) {
    case 1:
        monthName = "Month Name is January";
        break;
    case 2:
        monthName = "Month Name is February";
        break;
    case 3:
        monthName = "Month Name is March";
        break;
    case 4:
        monthName = "Month Name is April";
        break;
    case 5:
        monthName = "Month Name is May";
        break;
    case 6:
        monthName = "Month Name is June";
        break;
    case 7:
        monthName = "Month Name is July";
        break;
    case 8:
        monthName = "Month Name is August";
        break;
    case 9:
        monthName = "Month Name is Sepetember";
        break;
    case 10:
        monthName = "Month Name is October";
        break;
    case 11:
        monthName = "Month Name is November";
        break;
    case 12:
        monthName = "Month Name is December";
        break;
    default:
        monthName = "invalid moth number"
}

console.log(`Month name : ${monthName}
    Month number : ${monthNumber}`);
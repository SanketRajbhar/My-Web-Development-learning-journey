// Take a number from 1 to 7. 
// Using switch-case: 
// 1 → Monday 
// 2 → Tuesday 
// 3 → Wednesday 
// 4 → Thursday 
// 5 → Friday 
// 6 → Saturday 
// 7 → Sunday 
// For any other number: 
// Invalid day

let number = 7;
let day;

switch (number) {
    case 1:
        day = "sunday";
        break;
    case 2:
        day = "monday";
        break;
    case 3:
        day = "tuesday";
        break;
    case 4:
        day = "wednesday"
        break;
    case 5:
        day = "thursday";
        break;
    case 6:
        day = "friday";
        break;
    case 7:
        day = "saturday";
        break;
    default:
        day = "Invalid day"
}

console.log(day);
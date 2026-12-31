// Take a person’s age.
//     Display:
// 0–12   
// → Child
// 13–19  → Teenager
// 20–59  → Adult
// 60 +    
// → Senior Citizen
// Also handle invalid negative ages.



let age = 60;
let typeOfAge;

if (age < 0) {
    typeOfAge = "Invalid input age"
} else if (age <= 12) {
    typeOfAge = "→ Child"
} else if (age <= 19) {
    typeOfAge = "→ Teenager"
} else if (age <= 59) {
    typeOfAge = "→ Adult"
} else {
    typeOfAge = "→ Senior Citizen"
}


console.log(`your age ${age} ${typeOfAge} `);


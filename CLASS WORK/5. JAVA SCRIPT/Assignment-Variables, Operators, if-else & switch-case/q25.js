let age = 60;
let numberOfTickets = 2

let total;
let note;

if (numberOfTickets > 0) {
    if (age <= 12) {
        total = numberOfTickets * 100
    } else if (age <= 59) {
        total = numberOfTickets * 200
    } else {
        total = numberOfTickets * 120
    }
    note = "booking complet"
} else {
    total = numberOfTickets * 0
    note = "booking Not complet  , invalid number of ticket"
}
console.log(` age : ${age}
    Numbers of ticket : ${numberOfTickets}
    total : ${total}
    note : ${note}
    `);
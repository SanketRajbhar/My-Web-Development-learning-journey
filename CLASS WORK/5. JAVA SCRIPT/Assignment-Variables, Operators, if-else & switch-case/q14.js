let hindi = 77;
let history = 45;
let polity = 43;

let totalMarks = hindi + history + polity
let average = totalMarks / 3

if (history >= 40 && hindi >= 40 && polity >= 40) {
    if (average >= 75) {
        console.log(
            `Your total marks : ${totalMarks}
    Your Avrerage : ${average}
    Your Division : Distinction`
        );
    } else if (average >= 60) {
        console.log(
            `Your total marks : ${totalMarks}
    Your Avrerage : ${average}
    Your Division : First Division`
        );
    } else if (average >= 50) {
        console.log(
            `Your total marks : ${totalMarks}
    Your Avrerage : ${average}
    Your Division : Second Division`
        );
    } else {
        console.log(
            `Your total marks : ${totalMarks}
    Your Avrerage : ${average}
    Your Division : Pass`
        );
    }

} else {
    console.log("Result: Fail");
}
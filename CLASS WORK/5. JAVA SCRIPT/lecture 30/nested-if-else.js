// nested if else

    const islogdin = false
const issubscribed = false

if (islogdin) {
    if (issubscribed) {
        console.log("you can access the video");
    } else {
        console.log("you can not access the video");

    }
} else {
    console.log("please log in");

}

const isAdult = true
const haveAdharCard = true

if (isAdult) {
    if (haveAdharCard) {
        console.log("you can enter the club");
    } else {
        console.log("please show your iddentity");
    }
} else {
    console.log("childrens are not allow");
}

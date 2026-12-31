// Array (oderd collection hai jo non primitive data type hota hai )

// problem 

// let proName1 = "t-shirt"
// let proName1Price = 5234

// let proName2 = "bag"
// let proName2Price = 5934

// let proName3 = "table"
// let proName3Price = 5734

// let kuchbhi = [ ]  // [] yahi array ka syntax hai

// solution 

// let products = ["sanket", "aayush", "nishant", "sonu", "nandani"] // acces karne ke liye q ki koi bhi chize 0 se suru hota hai isliye 0 laga hai
// console.log(products);
// console.log(products[0]);
// console.log(products[2]);
// console.log(products[1]);

// console.log(products[1], products[2]);  // ek baar me do chiz lene ke liye

// console.log(products.length); // kitna chize hai total count karne ke liye
// console.log(products[products.length -1] ); // last wala ko check karne ke liye
// console.log(products.at(-3)) // starting 0 se hota hai par end se start kare to wo 0 se nhi -1 se suru hoti hai

// let productss = ["t-shirt", "bag", "table"]

// for (let i = 0; i < productss.length; i++) {
//     console.log(products[i]);
// }

// let userName = ["Sanket", "Rajbhar", "my instagram "]
// console.log(userName);
// console.log(userName.length);
// for (let i = 0; i < userName.length; i++) {
//     console.log(userName[i]);
// }


// nested Array

// let userName = [["Sanket", 200], ["Rajbhar", 400], ["my instagram", 300]]

// let firstUserName = userName[0]
// console.log(firstUserName[0]);

// console.log(userName[0][0]); // yaha order depend karta hai / do syntex likhne se better hai ek baar me likh ke acces le lenge

// for (let i = 0; i < userName.length; i++) {
//     console.log(userName[i][1]);  // kisi user ka price dekhne ke liye  // par ye wrong tarika hai
//     console.log(userName[i][0]);  // kisi user ka Name dekhne ke liye // par ye wrong tarika hai
//     console.log(userName[i][0], userName[i][1]);  // name + price dono check karne ke liye l
// }


// let userName = [["Sanket", 200], ["Rajbhar", 400], ["my instagram", 300]]
// userName.push("hello")    // clg karne pe end me hello laga dega
// userName.pop()  // last se delete kar dega jitna value denge utna delete kar dega
// userName.unshift("hello")  // strat me hello add karta hai
// userName.shift()  // last se delete karta hai
// console.log(userName);
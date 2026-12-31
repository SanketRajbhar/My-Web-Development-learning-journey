// Object (object is  a collection of related properties or method / collection of key & values)

//  let sanket = { }   // yahi hai object ka syntex
//  let sanket = [ ]  // yahi hai array ka syntex



// let product1 = ["iphone", 54689] // array 
// let product2 = {
//     name: "iphone",
//     price: 54689
// }  // object



// let product1 = [56835, 4.5, 75, 10, "iphone"]

// array ke hisab se dekhne ke liye
// console.log(product1[0]);
// console.log(typeof product1);

// let product2 = {
//     price: 57633,   // price is key(hamesh string hota hai) and 57633 is value (kuch bhi ho skta hai like --  number , object , sting arry , function, nul) aur jab dono ko mila denge to wo property kahte hai 
//     avgRating: 4.5,
//     totalRevies: 75,
//     discount: 50,
//     productName: "iphone 25 pro max",
//     printProductName: function () {  // yahi method hai
//         console.log(this.productName); // object ke under hi kuch jo key ko dekhna hai to this. lagana hoga
//     },
//     printDiscount() {
//         console.log(this.discount);
//     }
// }

// in tin type se dekh skte hai
// console.log(product2);
// console.log(product2.totalRevies);
// console.log(product2["totalRevies"]);


// product2.printProductName()  // method ke hisab se dekhne ke liye  ( method hi function hota hai , function ko agar ham kisi objrct ke under likh dete hai to wo method ban jata hai)

// let res = product2.printProductName()
// console.log(res);
// product2.printDiscount()


// console.log(Object.keys(product2));  // object me jitna key hai sabb dikhega
// console.log(Object.values(product2));  // object me jitna key hai sabb dikhega
// console.log(Object.entries(product2));  // array of arry returne krta hai value and key dono



// for off loop (array ke liye hota hai)

// for( value of product1){
//     console.log(value);
// }


// long way for loop 
// for( let  i = 0 ; i < product1.length; i++){
//     console.log(product1[i]);
// }

// for each method/ call back function   (array ke liye hota hai)  jab aap kisi function ko as a argument pass karte ho to use call back function kahte hai 

// product1.forEach(function (value, index) {
//     console.log(value, index);
// })


// function b(fun){
//     console.log("b");
//     console.log(fun);
//     fun()
// }

// let a = function(){
//     console.log("a");
// }

// b(a)


// for in loop  (object/array me use hota hai use dekhne ke liye )  key milegi   // arrray me index milega

// for ( value in product1){
//     console.log(product1[value]);
// }


// destructuring

// Array ki destructuring

// let product1 = [56835, 4.5, 75, 10,"iphone"]

// const [name, price, rating, discount, date] = ["iphone", 56835, 4.5, 75, 10]
// console.log(price);
// console.log(discount);


// object ki destructuring

// let product2 = {
//     price: 57633,
//     avgRating: 4.5,
//     totalRevies: 75,
//     discount: 50,
//     productName: "iphone 25",
//     variants: ["pro", "base", "pro max"],
//     manufacturerDetail: {
//         city: "Dhampur",
//         state: "Up",
//         country: "India",
//         price: 30000
//     },
//     printProductName: function () {
//         console.log(this.productName);
//     },
//     printDiscount() {
//         console.log(this.discount);
//     }
// }


// let { price, discount, avgRating } = product2

// console.log(price , discount , avgRating);


// for ([key, value] of Object.entries(product2)) {
//     console.log(key, value);
// }





// rest oprator & spred oprator

// let arr = [53, 15, 626, 7, 43, 57, 23, 54, 752, 43]

// console.log(arr);
// console.log(...arr);    // spread operator output --> 53 15 626 7 43 57 23 54 752 43

// console.log(Math.min(...arr));

// let a = [1, 2]
// let b = [3, 4]

// let c = [...a, ...b] // array merging by spread operator
// console.log(...c);
// // Math.max(c)



// rest operator    // sabko combine krta hai array me bilkul uper wale ka ulta

// let product1 = [56835, 4.5, 75, 10, "iphone"]

// const [n, p, ...hello] = ["iphone", 56835, 4.5, 75, 10]


// console.log(hello);


function add(...numbers) {
    let total = 0;
    for (value of numbers) {
        total += value
    }
    return total;
}

console.log(add(4, 5, 5, 2, 2));


// let { manufacturerDetail, ...userKeLiyeDetail } = product2; // rest

// console.log(userKeLiyeDetail);



// let Math2 = {
//     abs(){

//     },
//     ceil(){

//     },
//     floor(){

//     }
// }

// product2.first-name     // error
// product2["first-name"]

// Math2.abs()
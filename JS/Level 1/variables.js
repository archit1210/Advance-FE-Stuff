var a = 10;
var a = 20; // re-declaration is allowed
console.log(a)


let b = 10;
// b = 20; re-assignment is allowed
console.log(b)

const c = 20;
// c = 20; re-assignment is not allowed
console.log(c)


if(true) {
    var a = 10;
    let b = 20;
    const c = 30;
}

console.log("Outside the if block");
console.log(a)

// let keyword follows the block scope
// if(true) {
//     let x = 20;
//     console.log(x)
// }

// console.log(x)

const country = "INDIA"

if(true) {
    const country = "USA"
    console.log(country)
}

console.log(country)

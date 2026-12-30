// hoisting is the concept in js where the variable declarations are moved up to their containing scope


// hoisting with var
console.log(x)
var x = 20 // prints undefined


// hoisting with let
// console.log(y)
let y = 20 // prints reference error


var name = "Archit"
var name = "Tanmay"
console.log(name)

let name1 = "Lokhande"
name1 = "Kudalkar"
console.log(name1)

const name2 = "xyz"
// re-assignment is not allowed
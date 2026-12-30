// primitive and reference types in js

let age = 20
let age1 = age

age = 21;


console.log(age)
console.log(age1)

let object1 = {
    name : "Archit",
    age : 23,
}

let object2 = object1
console.log(object1)
console.log(object2)


object2.name = "Lokhande"
console.log(object1)

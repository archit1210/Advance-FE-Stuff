// const { useInsertionEffect } = require("react")

// function eatPizza() {
//     console.log("Pizza is so yummy..!!!")
// }

// function orderPizza (callback) {
//     console.log("Pizza is ordered..!!")
//     console.log("Pizza is being prepared...!!")

//     callback()
// }

// orderPizza(eatPizza)


function messageMe () {
    console.log("I have reached the home..!!!")
}

function travelBackHome (callback) {
    console.log("Travelling back to home..!!")
    console.log("Reaching home..!!")
    callback();
}

travelBackHome(messageMe)
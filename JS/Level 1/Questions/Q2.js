function checkEvenOdd1 (x) {
    if (x % 2 === 0) {
        return true
    }
    return false
}


const checkEvenOdd2 = function (x) {
    if (x % 2 === 0) {
        return true
    }
    return false
}

let checkEvenOdd3 = (x) => {
    if (x % 2 === 0) {
        return true
    }
    return false
}


const result1 = checkEvenOdd1(4)
const result2 = checkEvenOdd2(43)
const result3 = checkEvenOdd3(49)

console.log(result1)
console.log(result2)
console.log(result3)

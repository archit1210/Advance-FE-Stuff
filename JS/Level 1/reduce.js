const numbers1 = [10, 20, 30, 40, 50];
const sum = numbers1.reduce((acc, current) => {
    return acc + current;
}, 0)
console.log(sum)

const numbers2 = [2, 3, 4, 5];
const product = numbers2.reduce((acc, current) => {
    return acc * current
}, 1)
console.log(product)

const numbers3 = [10, 45, 20, 80, 35, 60, -1];
const largest = numbers3.reduce((acc, curr) => {
    return acc > curr ? acc : curr;
}, numbers3[0])

const smallest = numbers3.reduce((acc, curr) => {
    return acc < curr ? acc : curr;
}, numbers3[0])

const count = numbers3.reduce((acc) => {
    return acc + 1
}, 0)
console.log(largest)
console.log(smallest)
console.log(count)

const products = [
  { name: "Laptop", price: 50000 },
  { name: "Mobile", price: 20000 },
  { name: "Tablet", price: 15000 },
  { name: "Mouse", price: 500 }
];

const total = products.reduce((acc ,curr) => {
    return acc + curr.price
}, 0)

console.log(total)

const students = [
  { name: "Rahul", marks: 35 },
  { name: "Priya", marks: 80 },
  { name: "Amit", marks: 25 },
  { name: "Sneha", marks: 65 },
  { name: "Vijay", marks: 90 }
];


const marks = students.reduce((acc, curr) => {
    return curr.marks >= 40 ? acc + curr.marks : acc
}, 0)

console.log(marks)
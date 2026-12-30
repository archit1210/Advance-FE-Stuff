const numbers = [10, -20, 30, 40, 50];
const result = numbers.every(number => number > 0)
console.log(result)

const students = [
  { name: "Rahul", marks: 65 },
  { name: "Priya", marks: 80 },
  { name: "Amit", marks: 45 },
  { name: "Sneha", marks: 70 }
];

const final = students.every(student => student.marks > 40)
console.log(final)

const products = [
  { name: "Mouse", price: 500 },
  { name: "Keyboard", price: 1500 },
  { name: "Headphone", price: 2000 }
];

const final2 = products.every(product => product.price < 10000)
console.log(final2)
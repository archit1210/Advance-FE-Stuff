const numbers1 = [10, 20, 30, 60, 40];
const result1 = numbers1.some(number => number > 50)
console.log(result1)

const numbers2 = [1, 3, 5, 7, 8];
const result2 = numbers2.some(number => number % 2 === 0)
console.log(result2)

const names = ["Rahul", "Priya", "Priyanka", "Sneha"];
const result3 = names.some(name => name.toString().startsWith('A'))
const result4 = names.some(name => name.toString().length >= 8)
console.log(result3)
console.log(result4)

const students = [
  { name: "Rahul", marks: 65 },
  { name: "Priya", marks: 80 },
  { name: "Amit", marks: 25 },
  { name: "Sneha", marks: 70 }
];

const result5 = students.some(student => student.marks < 40)
console.log(result5)

const products = [
  { name: "Mobile", price: 20000 },
  { name: "Laptop", price: 45000 },
  { name: "Tablet", price: 15000 }
];

const result6 = products.some(product => product.price > 50000)
console.log(result6)


const employees = [
  { name: "Rahul", salary: 25000 },
  { name: "Priya", salary: 35000 },
  { name: "Amit", salary: 18000 }
];

const result7 = employees.some(employee => employee.salary < 20000)
console.log(result7)

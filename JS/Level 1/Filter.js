const numbers1 = [1, 2, 3, 4, 5, 6, 7, 8];
const evenNumbers = numbers1.filter(number => number % 2 == 0)
const oddNumbers = numbers1.filter(number => number % 2 != 0)
console.log(evenNumbers)
console.log(oddNumbers)

const numbers2 = [10, 45, 60, 75, 30, 90];
const largeNumber = numbers2.filter(number => number >= 50)
console.log(largeNumber)

const names = ["Rahul", "Amit", "Priyanka", "Sneha", "Abhishek"];
const longNames = names.filter(name => name.toString().length > 5)
console.log(longNames)

const numbers3 = [-10, 20, -30, 40, 50, -5];
const positives = numbers3.filter(number => number > 0)
console.log(positives)

const students = [
  { name: "Rahul", marks: 35 },
  { name: "Priya", marks: 80 },
  { name: "Amit", marks: 25 },
  { name: "Sneha", marks: 65 }
];

const higherMarks = students.filter(students => students.marks >= 40)
console.log(higherMarks)

const products = [
  { name: "Laptop", price: 50000 },
  { name: "Mouse", price: 500 },
  { name: "Keyboard", price: 800 },
  { name: "Monitor", price: 12000 }
];

const cheapProduct = products.filter(product => product.price <= 1000)
console.log(cheapProduct)

const users = [
  { name: "Rahul", age: 16 },
  { name: "Priya", age: 22 },
  { name: "Amit", age: 17 },
  { name: "Sneha", age: 25 }
];

const voters = users.filter(user => user.age >= 18)
console.log(voters)

const DBusers = ["Amit", "Rahul", "Anjali", "Priya", "Akash"];
const dbOps = DBusers.filter(user => user.toString().startsWith('A'))
console.log(dbOps)


const employees = [
  { name: "Rahul", salary: 25000 },
  { name: "Priya", salary: 45000 },
  { name: "Amit", salary: 30000 },
  { name: "Sneha", salary: 55000 }
];

const higherSalary = employees.filter(employee => employee.salary > 30000)
console.log(higherSalary)
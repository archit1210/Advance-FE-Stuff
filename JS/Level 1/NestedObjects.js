const numbers1 = [1, 2, 3, 4, 5, 6, 7, 8];
const evenDoubles = numbers1.filter(number => number % 2 == 0).map(num => num*2)
console.log(evenDoubles)

const numbers2 = [5, 10, 15, 20, 25, 30];
const squared = numbers2.filter(number => number > 10).map(num => num ** 2)
console.log(squared)

const names = ["Amit", "Rahul", "Priya", "Raj", "Sneha"];
const newNames = names.filter(name => name.toString().length > 4)
                      .map(name => name.toUpperCase())
console.log(newNames)


const students = [
  { name: "Rahul", marks: 35 },
  { name: "Priya", marks: 80 },
  { name: "Amit", marks: 25 },
  { name: "Sneha", marks: 65 },
  { name: "Vijay", marks: 90 }
];

const selectedStudents = students.filter(students => students.marks > 50).map(student => student.name)
console.log(selectedStudents)


const products = [
  { name: "Mouse", price: 500 },
  { name: "Keyboard", price: 1500 },
  { name: "Monitor", price: 12000 },
  { name: "Headphone", price: 1800 }
];

const saleProds = products.filter(product => product.price > 1500).map(product => product.price * 0.10)
console.log(saleProds)

const users = [
  { name: "Rahul", age: 16 },
  { name: "Priya", age: 22 },
  { name: "Amit", age: 17 },
  { name: "Sneha", age: 25 },
  { name: "Vijay", age: 19 }
];

const adultUsers = users.filter(user => user.age > 18).map(user => user.name)
console.log(adultUsers)


const employees = [
  { name: "Rahul", salary: 25000 },
  { name: "Priya", salary: 45000 },
  { name: "Amit", salary: 35000 },
  { name: "Sneha", salary: 55000 }
];

const result = employees
  .filter((emp) => emp.salary > 30000)
  .map((emp) => {
    return {
      name: emp.name,
      salary: emp.salary + (emp.salary * 10) / 100
    };
  });

console.log(result);

const products2 = [
  { name: "Laptop", available: true, price: 50000 },
  { name: "Mobile", available: false, price: 20000 },
  { name: "Tablet", available: true, price: 15000 },
  { name: "Watch", available: false, price: 5000 }
];

const available = products2.filter((product) => product.available)
                           .map((product) => product.name)

console.log(available)

const users2 = [
  { name: "Rahul", city: "Mumbai" },
  { name: "Priya", city: "Pune" },
  { name: "Amit", city: "Mumbai" },
  { name: "Sneha", city: "Delhi" },
  { name: "Vijay", city: "Mumbai" }
];

const newUsers = users2.filter((user) => user.city === "Mumbai").map((user) => user.name.toString().toUpperCase())

console.log(newUsers)
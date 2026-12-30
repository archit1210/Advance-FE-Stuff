let arr1 = [1,2,3,4,5]
let arr2 = arr1.map(item => item*2)
console.log(arr2)

arr1 = [2,3,4,5,6]
arr2 = arr1.map(element => element ** 2)
console.log(arr2)

let names = ["Archit","Lokhande","Pawan","Aditya","Naman"]
let upparNames = names.map(name => name.toString().toUpperCase())
let firstCharater = names.map(name => name.toString().charAt(0))
console.log(firstCharater)
console.log(upparNames)

let tempreture = [0, 20, 30, 40];
let newTempreture = tempreture.map(newTemp => (newTemp * 9/5) + 32)
console.log(newTempreture)


const products = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Mobile", price: 20000 },
  { id: 3, name: "Tablet", price: 15000 }
];

const prices = products.map(product => product.price)
const discount = prices.map(price => price*0.10)
console.log(prices)
console.log(discount)
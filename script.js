const multiple = (a, b = 3, c = 2) => a * b * c;

console.log(multiple(10, 5));
console.log(multiple(10));
console.log(multiple(2, 3, 4));

const sum = (a, b) => a + b;
console.log(sum(10, 2));

const numbers = [1, 2, 3, 4];
const squares = numbers.map(n => n * n);
console.log(squares);

const names = ["Soheil", "Ali"];
names.forEach(name => console.log(name));

const person = [
  { name: "Soheil", age: 30, job: "Programmer", MaritalStatus: true },
  { name: "Ali", age: 20, job: "Graphic Desiner", MaritalStatus: false }
];

person.forEach((p, index) => console.log(index, p));

const sumAll = (...numbers) => numbers.reduce((total, n) => total + n, 0);
console.log(sumAll(1, 2, 3, 4));

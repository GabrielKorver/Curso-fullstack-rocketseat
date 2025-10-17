// Operadores Lógicos

let one = 1
let two = 2

// IGUAL A
console.log(one == 1) // true
console.log(one == two) // false
console.log(one == "1") // true

// DIFERENTE DE
console.log(one != two) // true
console.log(one != 1) // false
console.log(one != "1") // false

// ESTRICTAMENTE IGUAL A
console.log(one === 1) // true
console.log(one === "1") // false   

// ESTRICTAMENTE DIFERENTE DE
console.log(one !== two) // true
console.log(one !== 1) // false
console.log(one !== "1") // true

// MAYOR QUE
console.log(one > two) // false
console.log(two > one) // true
console.log(one > 1) // false
console.log(one > 0) // true

// MENOR QUE
console.log(one < two) // true
console.log(two < one) // false
console.log(one < 1) // false
console.log(one < 2) // true

// MAIOR O IGUAL QUE
console.log(one >= two) // false
console.log(two >= one) // true
console.log(one >= 1) // true
console.log(one >= 0) // true

// MENOR O IGUAL QUE
console.log(one <= two) // true
console.log(two <= one) // false
console.log(one <= 1) // true
console.log(one <= 0) // false
const creditCard = "1234123412344928"

console.log(creditCard.length)

const lastNumber = creditCard.slice(-4)

console.log(lastNumber)

//OCULTA TODOS OS DIGITOS MOSTRANDO SOMENTO OS ULTIMOS 4 DIGITOS
const maskedNumber = lastNumber.padStart(creditCard.length, "#")
console.log(maskedNumber)

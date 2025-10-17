const creditCard = "1234 5679 1011 121"

console.log(creditCard.length)

const lastNumber = creditCard.slice(0, 4)

console.log(lastNumber)

//MOSTRO OS PRIMEIROS 4 DIGITOS E OCULTA O RESTO
const maskedNumber = lastNumber.padEnd(creditCard.length, "#")
console.log(maskedNumber)
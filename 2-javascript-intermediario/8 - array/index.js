// Criando um array

let frutas = ["Banana", "Maçã", "Uva", "Pera"];
console.log(frutas);
console.log(frutas.length); // 4

// Acessando elementos do array
console.log(frutas[0]); // Banana
console.log(frutas[2]); // Uva
console.log(frutas[frutas.length - 1]); // Pera ultimo elemento do array

// Modificando elementos do array
frutas[1] = "Laranja";
console.log(frutas); // ['Banana', 'Laranja', 'Uva', 'Pera']

// Adicionando elementos ao array
frutas.push("Manga");

console.log(frutas); // ['Banana', 'Laranja', 'Uva', 'Pera', 'Manga']

// Removendo o último elemento do array
let ultimaFruta = frutas.pop();
console.log(ultimaFruta); // Manga
console.log(frutas); // ['Banana', 'Laranja', 'Uva', 'Pera']

// Removendo o primeiro elemento do array
let primeiraFruta = frutas.shift();
console.log(primeiraFruta);
console.log(frutas); // ['Laranja', 'Uva', 'Pera']

// Adicionando um elemento no início do array
frutas.unshift("Morango");
console.log(frutas); // ['Morango', 'Laranja', 'Uva', 'Pera']

// Encontrando o índice de um elemento
let indiceUva = frutas.indexOf("Uva");
console.log(indiceUva); // 2

// ordenando o array
frutas.sort();
console.log(frutas); // ['Laranja', 'Morango', 'Pera', 'Uva']

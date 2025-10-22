// Exemplo de desestruturação de array
const data = ["Gabriel", "gabriel@dev.com"];

const [username, email] = data;

console.log(username);
console.log(email);

// Exemplo com mais elementos
const fruits = ["Maçã", "Banana", "Laranja", "Uva"];

//ignorando o primeiro elemento _ para ignorar os demais elementos
const [_, second] = fruits;
console.log(second);

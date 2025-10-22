// O Find retorna o primeiro elemento do array que satisfaz a condição, caso não encontre retorna undefined

const values = [5, 12, 8, 130, 44];

const found = values.find((value) => value > 10);
console.log(`Primeiro item maior 10: ${found}`);

// Exemplo com objetos
const frutas = [
  { name: "maçã", quantidade: 23 },
  { name: "banana", quantidade: 20 },
  { name: "pera", quantidade: 25 },
];

const result = frutas.find((fruit) => fruit.name === "maçã");
console.log(result);

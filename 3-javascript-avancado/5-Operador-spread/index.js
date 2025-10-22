// O operador spread (...) pode ser usado para espalhar elementos de um array ou objeto
// em outro array ou objeto. Ele é útil para copiar, combinar ou adicionar elementos de forma

//Exemplos com arrays:
const array1 = [1, 2, 3];
console.log(...array1); // Saída: 1 2 3

//Exemplo com array de objetos:
const data = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
];

console.log(...data);

const value = [4, 6, 8, 12];

// Primeiro indice maior que 4, serve para encontrar em qual posição o elemento está
const index = value.findIndex((value) => value > 4);
console.log(`Index: ${index} , Valor: ${value[index]}`);

// Quando não acha retorna -1

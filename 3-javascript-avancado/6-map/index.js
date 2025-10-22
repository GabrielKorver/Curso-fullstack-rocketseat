//metodo map cria um novo array com os resultados da chamada de uma função para cada elemento do array original.

const produtos = ["Teclado", "Mouse", "Monitos"];
// Percorrendo o array
const prorutosFormatados = produtos.map((item) => {
  return item.toUpperCase();
});

console.log(prorutosFormatados);

const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map((number) => {
  return number * 2;
});

console.log(doubled); // [2, 4, 6, 8, 10]

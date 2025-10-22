// Os ... (OPERADOR REST) pode ser usado para capturar o restante dos elementos em um novo array
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function valores(a, ...rest) {
  console.log(a, rest); // 1
}

valores(1, ...numbers); // Passando todos os elementos do array como argumentos
// O operador rest captura os demais elementos em um novo array

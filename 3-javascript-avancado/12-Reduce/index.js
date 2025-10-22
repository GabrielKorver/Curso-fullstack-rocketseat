// Reduce é uma função de alta ordem em JavaScript que itera sobre um array e acumula um valor com base em uma função fornecida.

// array original (values)
// acumulador é o valor que vai sendo acumulado a cada iteração (accumulator)
// valorAtual da iteração atual (currentValue)
// valor inicial é o valor inicial do acumulador (0)
// index é o índice do elemento atual (opcional)

const numbers = [1, 2, 3, 4, 5];

const sum = numbers.reduce((acumulador, currentValue) => {
  console.log(`"Acumulador:" ${acumulador}`);
  console.log(`"Valor atual:"${currentValue}`);

  console.log("SOMA", acumulador + currentValue);
  console.log("---");
  return acumulador + currentValue;
}, 0);

//Exemplo de laço com incremento
let inicio = 0;
let passo = 2;
let fim = 10;

//Aqui ou -=passo para (decremento)
for (inicio; inicio <= fim; inicio += passo) {
  console.log(inicio);
}

//exemplo tabuada
let numero = 2;

for (let i = 1; i <= 10; numero * i++) {
  console.log(`${numero} * ${i} = ${numero * i}`);
}

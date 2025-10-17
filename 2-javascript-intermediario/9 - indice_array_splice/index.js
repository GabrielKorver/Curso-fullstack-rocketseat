let frutas = ["Banana", "Maçã", "Uva", "Pera"];

let frutaEscolhida = "Banana";
let indiceFrutas = frutas.indexOf(frutaEscolhida);
console.log(`O índice de ${frutaEscolhida} é ${indiceFrutas}`); // 0

//removendo um elemento pelo índice com metodo splice
frutas.splice(indiceFrutas, 1); // remove 1 elemento a partir do índice 0
console.log(frutas); // ['Maçã', 'Uva', 'Pera']
//se o elemento não existir, o método retorna -1

let message =
  "Essa é uma mensagem sem sentido para treinar lower case e upper case";

//Deixando tudo maisculo
console.log(message.toUpperCase());

//Deixando tudo em minusculo
console.log(message.toLowerCase());

//substituindo texto e deixa maiusculo ou minusculo.
console.log(message.replace("lower case e upper case", "teste".toUpperCase()));

//Pegar parte da frase do inicio com slice("","")
console.log(message.slice("0", "6"));

//Pegar parte da frase do final com slice("","")
console.log(message.slice("-4"));

let message2 = "    testando o método    ";
//Trim remove espaços em branco do incio e fim
console.log(message2.trim());

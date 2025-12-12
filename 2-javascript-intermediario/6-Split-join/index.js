let texto = "estudar, aprender, praticar";

//Transforma em array e separa por virgulua
let separar = texto.split(",");
console.log(separar);

// Divide a string em array, separando por espaço
let mensagem = "estou aprendendo javascrit";
console.log(mensagem.split(" "));

// Divide a string em array, separando por letra
console.log(mensagem.split(""));

// Divide a string em array, separando por letra "a"
console.log(mensagem.split("a"));

// UNIR STRINGS com JOIN
let nome = ["javacript", "css", "html"];
console.log(nome.join(", ")); // une com vírgula

// let dataAtual = new Date();
// console.log(dataAtual);

// let dia = dataAtual.getDate();
// let mes = dataAtual.getMonth() + 1;
// let ano = dataAtual.getFullYear();
// let hora = dataAtual.getHours();
// let minuto = dataAtual.getMinutes();
// let segundo = dataAtual.getSeconds();

// console.log(`${dia}/${mes}/${ano} ${hora}:${minuto}:${segundo}`);

// //Data especifica
// console.log(new Date(2024, 6, 30, 12, 35, 0)); // ano / mes(0 a 11) / dia : hora / minuto / segundo

// //Hora especifica
// console.log();

// // Domingo = 0
// console.log(dataAtual.getDay());

//formatando o dia para ter 2 digitos
let horaAjustada = new Date("2025-07-02T10:30:00");
console.log(horaAjustada.getDate().toString().padStart(2, "0"));

//formatando o mes de forma correta conforme definimos
let mesAjustado = new Date("2025-07-02T10:30:00");
console.log((mesAjustado.getMonth() + 1).toString().padStart(2, "0"));

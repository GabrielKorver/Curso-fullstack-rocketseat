const cep = "06385-600";
const URL = `https://viacep.com.br/ws/${cep}/json/`;

const response = await fetch(URL); // await = aguarda resposta da api
const data = await response.json();

console.log(data);

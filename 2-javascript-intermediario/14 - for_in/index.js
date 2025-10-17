let pessoa = {
  name: "Gabriel",
  age: 13,
  email: "gabriel@dev.com.br",
};

//Percorre as propriedades do objeto
for (let objeto in pessoa) {
  //exibe o nome da propriedade
  console.log(objeto);

  //exibe o conteúdo da propriedade
  console.log(pessoa[objeto]);
}

let estudantes = ["Rodrigo", "João", "Amanda"];
for (let index in estudantes) {
  console.log(estudantes[index]);
}

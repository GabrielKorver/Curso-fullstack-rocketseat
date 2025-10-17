// Opcional chaining (?.)
// Permite acessar propriedades de objetos que podem não existir sem causar um erro 

const user = {
    name: "Gabriel",
    age: 31,
    address: {
        street: "Rua X",
        number: "XII",
    },
    // geo: {
    //     latitude: 47.8081,
    //     longitude: 42.5458
    // }
}
console.log(user?.geo?.latitude)

// Operacao de coalescência nula (??)
// Permite definir um valor padrão para uma variável caso ela seja null ou undefined
const nome = null
const idade = undefined
const cidade = "São Paulo"

console.log(nome ?? "Nome não informado")
console.log(idade ?? "Idade não informada")
console.log(cidade ?? "Cidade não informada")
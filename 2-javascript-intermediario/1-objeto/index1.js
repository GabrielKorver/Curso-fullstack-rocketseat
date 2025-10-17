// Objeto vazio
const person = {}


// Objeto com propriedade e valor
const user = {
    name: {
        first_name: "Gabriel",
        seccond_name: "Almeida"
    },
    email: "gabriel@dev.com.br",
    age: 31,
    address: {
        street: "Rua X",
        neighborhood: "Vila São Jorge",
        city: "São Paulo"
    },
    senha: "Ga123456789",
    //metodo de objeto só funciona com function
    message: function () {
        console.log(`Função dentro do objeto, Olá ${this.name.first_name}`)
    }
}


// Typo do objeto
console.log(typeof person)
console.log(typeof user)


// Acessando objeto com notação ponto
console.log(`Bem vindo ${user.name.first_name} ${user.name.seccond_name}`)
//Acessando objeto com colchetes
console.log(`Bem vindo ${user["name"]["first_name"]} ${user["name"]["seccond_name"]}`)

//Usando método de dentro do objeto
user.message()

//Atualizar Objeto
user.name.first_name = "Caroline"
user.name.seccond_name = "Edwirgens"
console.log(user)
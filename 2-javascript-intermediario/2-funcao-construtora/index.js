// Função construtora


// Exemplo sem função construtora
function CriarProduto(nome, preco) {
    const produto = {}
    produto.nome = nome
    produto.preco = preco
    produto.detalhes = function () {
        console.log(`Nome: ${this.nome}, Preço: R$${this.preco}`)
    }
    return produto
}

const produto1 = new CriarProduto("Calça", 59.90)
produto1.detalhes()
console.log(produto1)




//Exemplo com função construtora
function Person(name, age) {
    this.name = name
    this.age = age
}
const person1 = new Person("Gabriel", 31)
const person2 = new Person("Ana", 25)
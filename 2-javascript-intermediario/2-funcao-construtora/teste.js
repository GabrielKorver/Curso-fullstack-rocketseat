function products(nome, preco) {
  const product = { nome, preco };

  product.detalhes = function () {
    console.log(`Nome do produto: ${this.nome}, preço: ${this.preco} reais.`);
  };

  return product;
}

// criar teclado
const ProdutoTeclado = products("teclado", 100);

ProdutoTeclado.detalhes();
console.log(ProdutoTeclado);

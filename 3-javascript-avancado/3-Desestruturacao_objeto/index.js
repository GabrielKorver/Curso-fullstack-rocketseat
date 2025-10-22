const produto = {
  descricao: "Smartphone",
  preco: 1999,
  caracteristicas: {
    camera: "12MP",
    armazenamento: "128GB",
  },
};

const {
  descricao,
  preco,
  caracteristicas: { camera, armazenamento },
} = produto;
console.log(descricao); // Smartphone
console.log(preco); // 1999
console.log(camera);

function exibirItem({ descricao, preco }) {
  console.log(`Item: ${descricao}, Preço: ${preco}`);
}

exibirItem({ descricao: "Notebook", preco: 2999 });

const posts = [
  {
    id: 1,
    perguntar: "Como faz um componente modal em react",
    autor: "Gabriel",
    relacionado: "html",
  },
  {
    id: 2,
    perguntar: "Como faz um componente modal em react",
    autor: "Gabriel",
    relacionado: "css",
  },
  {
    id: 10,
    perguntar: "Como faz um componente modal em react",
    autor: "Gabriel",
    relacionado: "javascript",
  },
  {
    id: 3,
    perguntar: "Como faz um componente modal em react",
    autor: "Mayara",
    relacionado: "html",
  },
  {
    id: 4,
    perguntar: "Como faz um componente modal em react",
    autor: "Mayara",
    relacionado: "css",
  },
  {
    id: 11,
    perguntar: "Como faz um componente modal em react",
    autor: "Mayara",
    relacionado: "javascript",
  },
  {
    id: 5,
    perguntar: "Como faz um componente modal em react",
    autor: "Kauna",
    relacionado: "html",
  },
  {
    id: 6,
    perguntar: "Como faz um componente modal em react",
    autor: "Kaua",
    relacionado: "css",
  },
  {
    id: 17,
    perguntar: "Como faz um componente modal em react",
    autor: "Kaua",
    relacionado: "javascript",
  },
];

// COLOCAR html,css ou javascript
const pesquisa = "css"; //MUDAR AQUI PARA ALTERAR O FILTRO

const filtroPost = posts.filter(
  (post) => post.relacionado.toLowerCase() === pesquisa.toLowerCase()
);
console.log(filtroPost);

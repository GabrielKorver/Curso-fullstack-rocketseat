// Classes em JavaScript

// Uma classe é um modelo para criar objetos com propriedades e métodos predefinidos.
// A sintaxe de classe foi introduzida no ECMAScript 2015 (ES6) e é uma forma mais clara e concisa de criar objetos e lidar com herança em JavaScript.
class Person {
  constructor(name) {
    console.log("Olá", name);
  }
}

const person = new Person("John");

// Exemplo de classe com propriedades e métodos
class Products {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }
}
const product1 = new Products("Teclado");
console.log(product1.name); // Teclado

const product2 = new Products("mouse");
console.log(product2.name); // Teclado

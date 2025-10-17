class Animal {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  makeNoise() {
    console.log("Algum som genérico");
  }
}

class Dog extends Animal {
  makeNoise() {
    console.log("Au Au");
  }
}
const dog = new Dog("Rex", 5);
console.log(
  `O nome do cachorro é ${dog.name} e ele tem ${dog.age} anos, e ele faz o som:`
);
dog.makeNoise();

class Cat extends Animal {
  makeNoise() {
    console.log("Miau Miau");
  }
}
const cat = new Cat("Mingau", 3);
console.log(
  `O nome do gato é ${cat.name} e ele tem ${cat.age} anos, e ele faz o som:`
);
cat.makeNoise();

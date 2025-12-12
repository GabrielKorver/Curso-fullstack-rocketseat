function asyncPromessa() {
  return new Promise((resolve, reject) => {
    // Funcao aguarda 3000 segundos
    setTimeout(() => {
      const isSucess = false; // alterar aqui!!!!

      if (isSucess) {
        resolve("Processo aprovado");
      } else {
        reject("Processo não aprovado");
      }
    }, 3000);
  });
}

asyncPromessa()
  .then((res) => {
    console.log("Sucesso");
  })
  .catch((error) => {
    console.log("Error:", error);
  });

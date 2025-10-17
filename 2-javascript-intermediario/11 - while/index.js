let execute = true;

while (execute === true) {
  let pergunta = prompt("Deseja continuar? (1 sim ou  2 não)");

  if (pergunta === "1") {
    alert("Continuando...");
  } else if (pergunta === "2") {
    alert("Finalizando...");
    execute = false;
  } else {
    alert("Opção inválida. Digite 1 para sim ou 2 para não.");
  }
}

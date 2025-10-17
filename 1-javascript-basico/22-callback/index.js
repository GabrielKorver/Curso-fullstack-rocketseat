const servidor = (tarefa, callback) => {
    console.log(`iniciando o servidor: ${tarefa}`);
    callback();
}

servidor('Api node', () => {
    console.log('Servidor iniciado com sucesso!');
});
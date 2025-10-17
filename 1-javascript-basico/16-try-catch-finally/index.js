let numero = -5; // troque para um número positivo e veja a diferença

try {
    if (numero < 0) {
        // Se for negativo, lançamos um erro
        throw new Error('O número não pode ser negativo!');
    }

    console.log('Número válido:', numero);
} catch (erro) {
    console.error('Erro capturado:', erro.message);
} finally {
    console.log('Execução finalizada.');
}

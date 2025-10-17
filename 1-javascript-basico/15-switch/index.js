// switch

let opcaoes = {
    1: 'falar com o setor de vendas',
    2: 'falar com o setor de compras',
    3: 'falar com o setor de atendimento',
    4: 'falar com o setor de marketing',
}

let escolha = 15

switch (escolha) {
    case 1:
        console.log(opcaoes[1])
        break
    case 2:
        console.log(opcaoes[2])
        break
    case 3:
        console.log(opcaoes[3])
        break
    case 4:
        console.log(opcaoes[4])
        break
    default:
        console.log('Opção inválida')
}
// fim do switch
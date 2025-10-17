let senha = 12345678

console.log(senha.length) //Mostra quantos caracteres tem a senha

if (senha.length < 8) {
    console.log(`A senha deve conter 8 caracteres`)
} else {
    console.log(`Sua senha tem 8 caracteres ou mais, está correta!`)
}

//Transforma a senha em string para verificar quantos caracteres tem
console.log("A senha tem " + senha.toString().length + " Caracteres")


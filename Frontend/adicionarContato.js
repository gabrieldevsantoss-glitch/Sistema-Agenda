import { cadastrarContato } from '../sistema.js'

const Nome = document.getElementById('nomeContato')
const Email = document.getElementById("emailContato")
const Telefone = document.getElementById("telefoneContato")
const Endereco = document.getElementById("enderecoContato")
const botEnviar = document.getElementById('botCadastrar')


botEnviar.onclick = function(){
    const dados = {
        idUsuario: localStorage.getItem('idUsuario'),
        nome: Nome.value,
        telefone: Telefone.value,
        endereco: Endereco.value,
        email: Email.value
    }
    console.log(dados)
cadastrarContato(dados)
}









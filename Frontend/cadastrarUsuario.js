import { cadastrarUsuario } from '../sistema.js'

const Nome = document.getElementById("cadastrarNome")
const login = document.getElementById("cadastrarLogin")
const senha = document.getElementById("cadastrarSenha")
const botEnviar = document.getElementById('botCadastrar')


botEnviar.onclick = function () {
    if (Nome.value != "" && login.value != "" && senha.value != "") {
        const dados = {
            nome: Nome.value,
            login: login.value,
            senha: senha.value,
        }
        cadastrarUsuario(dados)
    } else {
        alert('informe os campos')
    }
}

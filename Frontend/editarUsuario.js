import { getUsuario, alterarUsuario } from '../sistema.js'

const novoNome = document.getElementById("editarNome")
const novoLogin = document.getElementById("editarLogin")
const novaSenha = document.getElementById("editarSenha")
const botEditar = document.getElementById('botEditar')
const botCancelar = document.getElementById('botCancelar')

const usuario = await getUsuario()

let usuarioOriginal = { ...usuario }

novoNome.value = usuario.nome
novoLogin.value = usuario.login
novaSenha.value = usuario.senha

botCancelar.onclick = function cancelarAlteracao() {
    novoNome.value = usuarioOriginal.nome
    novoLogin.value = usuarioOriginal.login
    novaSenha.value = usuarioOriginal.senha
    alert('as alterações foram desfeitas')
}

botEditar.onclick = function () {
    const dados = {
        idUsuario: usuario.idUsuario,
        nome: novoNome.value,
        login: novoLogin.value,
        senha: novaSenha.value,
    }
    alterarUsuario(dados)
}

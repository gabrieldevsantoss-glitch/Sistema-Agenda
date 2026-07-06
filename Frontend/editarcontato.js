
import {editarConato , buscarContatos, removerContato} from '../sistema.js'

const id = localStorage.getItem('idUsuario')
const novoNome = document.getElementById("editarNomeContato")
const novoEmail = document.getElementById('editarEmailContato')
const novoTelefone = document.getElementById('editarTelefoneContato')
const novoEndereco = document.getElementById('editarEnderecoContato')
const select = document.getElementById('select')
const botEditar = document.getElementById('botEditar')
const botCancelar = document.getElementById('botCancelar')


select.onchange = async function selecionarContato() {
const contatos = await buscarContatos(id)
const original = contatos.filter(c => c !== null )
.find(c => c.idContato == select.value)

novoNome.value = original.nome
novoEmail.value = original.email
novoTelefone.value = original.telefone
novoEndereco.value = original.endereco
}

async function optContato() {
 let OpcaoContato = (await buscarContatos(id)).filter(c => c !== null )
 .map(c => `<option value="${c.idContato}"> ${c.nome}</option>`)
select.innerHTML = OpcaoContato.join('')
return OpcaoContato

}
optContato()


botEditar.onclick = function salvar(){

 
  const dados = {
    idUsuario: id,
    idContato: select.value,
    nome: novoNome.value,
    telefone: novoTelefone.value,
    endereco: novoEndereco.value,
    email: novoEmail.value

  }
  editarConato(dados)

}


botCancelar.onclick = function remover(){
    removerContato(id, select.value)
}


import { verificarLogin, getUsuario, buscarContatos,deslogar } from '../sistema.js';

let corpoTabela = document.getElementById("corpoTabela")
let h1 = document.querySelector('h1')


if (!verificarLogin()){
  window.location.href = 'login.html';
}
const usuario = await getUsuario()
const contatos = await buscarContatos(usuario.idUsuario)
console.log(contatos)

h1.innerHTML = `Agenda de ${usuario.nome}`

const listContato = contatos
    .filter(contato => contato !== null)  
    .map(
        (contato) =>
            `<tr>
                <td>${contato.idContato}</td>
                <td>${contato.nome}</td>
                <td>${contato.telefone}</td>
                <td>${contato.email}</td>
                <td>${contato.endereco}</td>
            </tr>`
    )

const tBodyContatos = document.getElementById('corpoTabela');
tBodyContatos.innerHTML = listContato.join('');


const btnLogout = document.getElementById('btnLogout');
btnLogout.onclick = (e) => {
  e.preventDefault();
  deslogar()
}

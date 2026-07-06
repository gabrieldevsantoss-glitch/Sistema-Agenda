
const login = document.getElementById('idLogin')
const senha = document.getElementById('idSenha')
const botaoLogin = document.getElementById('botLogin')

import {logar} from '../sistema.js'

botaoLogin.onclick = function(){
   const dados = {
    login: login.value,
    senha: senha.value
   }
    logar(dados)
 

}
        
 
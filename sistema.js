const urlAPI = 'http://localhost:3333';

let idUsuario = localStorage.getItem('idUsuario');

export async function logar(dados) {
    const resposta = await fetch(`${urlAPI}/logar`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(dados),
    });
    const info = await resposta.json();

    if (resposta.status == 200) {
        alert(`Usuario logado: idUsuario:${info.idUsuario}`)
        localStorage.setItem('idUsuario', info.idUsuario);
        window.location.href = 'agenda.html';
    }
    if (resposta.status == 400) {
        alert(info.message)
    }
}
export function deslogar() {
    localStorage.removeItem('idUsuario');
    idUsuario = null;
    window.location.href = 'login.html';
}

export function verificarLogin() {
    if (idUsuario) {
        return true;
    } else {
        return false;
    }
}
export async function cadastrarUsuario(dados) {
    const resposta = await fetch(`${urlAPI}/usuario`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(dados),
    });
    const info = await resposta.json();

    if (resposta.status == 201) {
        alert(`Usuário cadastrado com sucesso!`);
        window.location.href = 'login.html';
    } else {
        alert(info.message);
    }
}

export async function alterarUsuario(dados) {
    const resposta = await fetch(`${urlAPI}/usuario`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(dados),
    });
    const info = await resposta.json();

    if (resposta.status == 200) {
        alert(`Dados do usuário alterados com sucesso!`);
        window.location.href = 'agenda.html';
    } else {
        alert(info.message);
    }
}
export async function getUsuario() {
    if (idUsuario) {
        const resposta = await fetch(`${urlAPI}/usuario/${idUsuario}`);
        const info = await resposta.json();
        if (resposta.status == 200) {
            return info;
        } else {
            alert(info.message);
        } 
    }
    return null;
}

export async function buscarContatos(idUsuario){
    const resposta = await fetch(`${urlAPI}/contatos/${idUsuario}`);
    const info = await resposta.json();
    
    if (resposta.status == 200){    
        return info;
    } else {
        alert(info.message);
    }

    return [];
}

export async function cadastrarContato(dados) {

const resposta = await fetch(`${urlAPI}/contato`, {
method: "POST",
headers: {
"Content-Type": "application/json",
},
body: JSON.stringify(dados),
})

   const info = await resposta.json();

    if (resposta.status == 201) {
        alert(`contato adicionado com sucesso!`)
        window.location.href = 'agenda.html';
    }
    if (resposta.status == 400) {
        alert(info.message)
    }


}

export async function editarConato(dados) {
    
    const resposta = await fetch(`${urlAPI}/contato`, {
method: "PUT",
headers: {
"Content-Type": "application/json",
},
body: JSON.stringify(dados),
});

const info = await resposta.json()

if(resposta.status == 200){
    alert('o contato foi alterado com sucesso!')
    window.location.href = 'agenda.html'
}
if(resposta.status == 400){
    alert(info.message)
}
}



export async function removerContato(idUsuario, idContato) {
    const resposta = await fetch(`${urlAPI}/contato/${idUsuario}/${idContato}`, {
        method: "DELETE",
    });

    const info = await resposta.json();

    if (resposta.status == 200) {
        alert('Contato removido!')
        window.location.href = 'agenda.html'
    }

    if (resposta.status == 400) {
        alert(info.message)
    }
}

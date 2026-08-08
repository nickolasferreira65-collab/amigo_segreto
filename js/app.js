let amigos = [];

function adicionarAmigo() {
    let amigo = document.getElementById('nome-amigo');
    if (amigo.value == ``) {
        alert('informe o nome do amigo'); return;
    }

    if (amigos.includes(amigo.value)) {
        alert('nome já adicionado'); return;
    }

    let lista = document.getElementById('lista-amigos'); amigos.push(amigo.value)
    if (lista.innerHTML == ``) {


        lista.innerHTML
            = amigo.value;
    } else {
        lista.textContent = lista.textContent + `,` + amigo.value;

    }
    function sortear() {
        if (amigos.length == 0) {
            alert('adicione amigos antes de sortear');
            return;
        }
        let indiceSorteado = Math.floor(Math.random() * amigos.length);
        alert(`amigo sorteado: ${amigos[indiceSorteado]}`);
    }
    embaralhar(amigos);

    let listaSorteio = document.getElementById('lista-sorteio');

    for (let i = 0; i < amigos.length; i++) {
        if (i == amigos.length - 1) {
            listaSorteio.innerHTML = listaSorteio.innerHTML + amigos[i] + '-->' + amigos[0] + '<br>';
        } else[
            listaSorteio.innerHTML = listaSorteio.innerHTML + amigos[i] + '-->' + amigos[i + 1] + '<br>'

        ]
    }
}

function embaralhar(lista) {
    for (let indice = lista.length; indice; indice--) {
        const indiceAleatorio = Math.floor(Math.random() * indice);
        [lista[indice - 1], lista[indiceAleatorio]] = [lista[indiceAleatorio], lista[indice - 1]];
        // atribuição via destruc turing
    }
}

function reiniciar() {
    amigos = [];
    document.getElementById('lista-amigos').innerHTML = '';
    document.getElementById('lista-sorteio').innerHTML = '';
}

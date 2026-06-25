const btnAdd = document.getElementById('add');       
const modal = document.getElementById('adicionar');  
const btnOk = document.getElementById('ok');         
const inputNome = document.getElementById('input');  
const listaHTML = document.getElementById('listaJogadores'); 
const btnGerarTorneio = document.getElementById('btnGerarTorneio');

const modalJogador = document.getElementById('modalJogador');
const inputJogador = document.getElementById('inputJogador');
const btnOkJogador = document.getElementById('okJogador');
const textoTimeAtual = document.getElementById('textoTimeAtual');

const estruturaTimes = {}; 
let timeSendoCriado = "";

btnAdd.addEventListener('click', () => {
    modal.classList.remove('escondido');
    inputNome.focus(); 
});

btnOk.addEventListener('click', () => {
    const nomeTime = inputNome.value.trim(); 

    if (nomeTime === "") {
        alert("Por favor, digite o nome do time!");
        return; 
    }

    if (estruturaTimes[nomeTime]) {
        alert("Este time já existe!");
        return;
    }

    timeSendoCriado = nomeTime;
    estruturaTimes[timeSendoCriado] = [];

    inputNome.value = "";
    modal.classList.add('escondido');

    textoTimeAtual.textContent = `Time: ${timeSendoCriado}`;
    modalJogador.classList.remove('escondido');
    inputJogador.focus();
});

btnOkJogador.addEventListener('click', () => {
    const nomeJogador = inputJogador.value.trim();

    if (nomeJogador === "") {
        alert("Digite ao menos 1 jogador para o time!");
        return;
    }

    estruturaTimes[timeSendoCriado].push(nomeJogador);

    const novoItem = document.createElement('li');
    novoItem.innerHTML = `<strong>${timeSendoCriado}</strong> <span style="color: #aaa; font-size: 14px;">(${estruturaTimes[timeSendoCriado].join(', ')})</span>`;
    listaHTML.appendChild(novoItem);

    inputJogador.value = "";
    modalJogador.classList.add('escondido');
    timeSendoCriado = "";
});

btnGerarTorneio.addEventListener('click', () => {
    const listaTimes = Object.keys(estruturaTimes);
    if (listaTimes.length < 2) {
        alert("Adicione pelo menos 2 times para gerar o torneio!");
        return;
    }

    const dadosPacote = {
        times: estruturaTimes
    };

    localStorage.setItem('dadosTorneioCompleto', JSON.stringify(dadosPacote));
    window.location.href = 'torneio.html';
});
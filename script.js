// Selecionando elementos do DOM
const climaContainer = document.getElementById('clima-conteudo');
const cepContainer = document.getElementById('cep-conteudo');
const btnAtualizar = document.getElementById('btn-atualizar');
const btnBuscarCep = document.getElementById('btn-buscar-cep');
const btnTema = document.getElementById('btn-tema');
const inputCep = document.getElementById('input-cep');
const selectCidade = document.getElementById('select-cidade');

// ==========================================
// 1. CONTROLE DE TEMA (DARK MODE + LOCALSTORAGE)
// ==========================================
function alternarTema() {
    // Alterna a classe 'dark-mode' no elemento <body>
    document.body.classList.toggle('dark-mode');
    
    // Verifica se o modo escuro ficou ativo
    const isDark = document.body.classList.contains('dark-mode');
    
    // Atualiza o texto do botão e salva a escolha no navegador
    btnTema.textContent = isDark ? 'Modo Claro' : 'Modo Escuro';
    try {
        localStorage.setItem('temaPreferido', isDark ? 'escuro' : 'claro');
    } catch (erro) {
        // Sem acesso ao localStorage, o tema vale só nesta visita
    }
}

function carregarTemaSalvo() {
    let temaSalvo = null;
    try {
        temaSalvo = localStorage.getItem('temaPreferido');
    } catch (erro) {
        temaSalvo = null;
    }
    if (temaSalvo === 'escuro') {
        document.body.classList.add('dark-mode');
        btnTema.textContent = 'Modo Claro';
    }
}

// ==========================================
// 2. FUNÇÃO ASSÍNCRONA PARA BUSCAR CLIMA
// ==========================================
async function carregarClima() {
    climaContainer.innerHTML = '<p class="loading">Buscando dados meteorológicos...</p>';
    
    // Coordenadas de cada cidade do seletor
    const cidades = {
        goiania: { nome: 'Goiânia - GO', lat: -16.6869, lon: -49.2648 },
        saopaulo: { nome: 'São Paulo - SP', lat: -23.5505, lon: -46.6333 },
        riodejaneiro: { nome: 'Rio de Janeiro - RJ', lat: -22.9068, lon: -43.1729 },
        brasilia: { nome: 'Brasília - DF', lat: -15.8267, lon: -47.9218 },
        belohorizonte: { nome: 'Belo Horizonte - MG', lat: -19.9167, lon: -43.9345 },
        salvador: { nome: 'Salvador - BA', lat: -12.9714, lon: -38.5014 },
        curitiba: { nome: 'Curitiba - PR', lat: -25.4284, lon: -49.2733 },
        fortaleza: { nome: 'Fortaleza - CE', lat: -3.7319, lon: -38.5267 }
    };
    const cidade = cidades[selectCidade.value] || cidades.goiania;
    const lat = cidade.lat;
    const lon = cidade.lon;
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

    try {
        // Faz a requisição HTTP e aguarda a resposta
        const resposta = await fetch(url);
        
        // Verifica se a resposta da rede foi bem-sucedida (status 200-299)
        if (!resposta.ok) {
            throw new Error('Erro ao conectar com o servidor de clima.');
        }

        // Converte o corpo da resposta para JSON
        const dados = await resposta.json();
        const clima = dados.current_weather;

        // Atualiza o HTML dinamicamente com Template Strings
        climaContainer.innerHTML = `
            <p><strong>Cidade:</strong> ${cidade.nome}</p>
            <p><strong>Temperatura:</strong> ${clima.temperature}°C</p>
            <p><strong>Velocidade do Vento:</strong> ${clima.windspeed} km/h</p>
            <p><small>Atualizado em: ${new Date().toLocaleTimeString()}</small></p>
        `;
    } catch (erro) {
        // Captura erros de rede ou lançados manualmente
        climaContainer.innerHTML = `<p class="erro">Falha: ${erro.message}</p>`;
    }
}

// ==========================================
// 3. FUNÇÃO ASSÍNCRONA PARA BUSCAR CEP
// ==========================================
async function buscarCep() {
    const cep = inputCep.value.trim();

    // Validação simples antes de chamar a API
    if (cep.length !== 8 || isNaN(cep)) {
        cepContainer.innerHTML = '<p class="erro">Digite um CEP válido com 8 números.</p>';
        return;
    }

    cepContainer.innerHTML = '<p class="loading">Consultando CEP...</p>';
    const url = `https://brasilapi.com.br/api/cep/v1/${cep}`;

    try {
        const resposta = await fetch(url);
        
        if (!resposta.ok) {
            throw new Error('CEP não encontrado.');
        }

        const dados = await resposta.json();

        cepContainer.innerHTML = `
            <p><strong>Rua:</strong> ${dados.street || 'Não informada'}</p>
            <p><strong>Bairro:</strong> ${dados.neighborhood || 'Não informado'}</p>
            <p><strong>Cidade/UF:</strong> ${dados.city} - ${dados.state}</p>
        `;
    } catch (erro) {
        cepContainer.innerHTML = `<p class="erro">${erro.message}</p>`;
    }
}

// ==========================================
// 4. EVENTOS E INICIALIZAÇÃO
// ==========================================
btnTema.addEventListener('click', alternarTema);
btnAtualizar.addEventListener('click', carregarClima);
btnBuscarCep.addEventListener('click', buscarCep);
selectCidade.addEventListener('change', carregarClima);

// Executa ao carregar a página pela primeira vez
carregarTemaSalvo();
carregarClima();

// ==========================================
// 5. COTAÇÃO DE MOEDAS (AWESOMEAPI)
// ==========================================
const moedasContainer = document.getElementById('moedas-conteudo');

async function carregarMoedas() {
    moedasContainer.innerHTML = '<p class="loading">Buscando cotações...</p>';
    const url = 'https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL,BTC-BRL';

    try {
        const resposta = await fetch(url);
        if (!resposta.ok) {
            throw new Error('Erro ao buscar as cotações.');
        }

        const dados = await resposta.json();
        const dolar = Number(dados.USDBRL.bid);
        const euro = Number(dados.EURBRL.bid);
        const bitcoin = Number(dados.BTCBRL.bid);

        moedasContainer.innerHTML = `
            <p><strong>Dólar:</strong> R$ ${dolar.toFixed(2).replace('.', ',')}</p>
            <p><strong>Euro:</strong> R$ ${euro.toFixed(2).replace('.', ',')}</p>
            <p><strong>Bitcoin:</strong> R$ ${bitcoin.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
        `;
    } catch (erro) {
        moedasContainer.innerHTML = `<p class="erro">Falha: ${erro.message}</p>`;
    }
}

// ==========================================
// 6. PRÓXIMOS FERIADOS (BRASILAPI)
// ==========================================
const feriadosContainer = document.getElementById('feriados-conteudo');

async function carregarFeriados() {
    feriadosContainer.innerHTML = '<p class="loading">Buscando feriados...</p>';
    const ano = new Date().getFullYear();
    const url = `https://brasilapi.com.br/api/feriados/v1/${ano}`;

    try {
        const resposta = await fetch(url);
        if (!resposta.ok) {
            throw new Error('Erro ao buscar os feriados.');
        }

        const dados = await resposta.json();
        const hoje = new Date().toISOString().slice(0, 10);
        const proximos = dados.filter(function (feriado) {
            return feriado.date >= hoje;
        }).slice(0, 3);

        if (proximos.length === 0) {
            feriadosContainer.innerHTML = '<p>Não há mais feriados neste ano.</p>';
            return;
        }

        feriadosContainer.innerHTML = proximos.map(function (feriado) {
            const partes = feriado.date.split('-');
            const data = partes[2] + '/' + partes[1] + '/' + partes[0];
            return `<p><strong>${data}</strong> - ${feriado.name}</p>`;
        }).join('');
    } catch (erro) {
        feriadosContainer.innerHTML = `<p class="erro">Falha: ${erro.message}</p>`;
    }
}

// ==========================================
// 7. BUSCA DE POKÉMON (POKÉAPI)
// ==========================================
const pokemonContainer = document.getElementById('pokemon-conteudo');
const inputPokemon = document.getElementById('input-pokemon');
const btnBuscarPokemon = document.getElementById('btn-buscar-pokemon');

async function buscarPokemon(nome) {
    const busca = (nome || inputPokemon.value).trim().toLowerCase();

    if (busca === '') {
        pokemonContainer.innerHTML = '<p class="erro">Digite o nome de um Pokémon.</p>';
        return;
    }

    pokemonContainer.innerHTML = '<p class="loading">Buscando Pokémon...</p>';
    const url = `https://pokeapi.co/api/v2/pokemon/${busca}`;

    try {
        const resposta = await fetch(url);
        if (!resposta.ok) {
            throw new Error('Pokémon não encontrado.');
        }

        const dados = await resposta.json();
        const tipos = dados.types.map(function (item) {
            return item.type.name;
        }).join(', ');

        pokemonContainer.innerHTML = `
            <img class="pokemon" src="${dados.sprites.front_default}" alt="${dados.name}">
            <p><strong>Nome:</strong> ${dados.name}</p>
            <p><strong>Tipo:</strong> ${tipos}</p>
            <p><strong>Altura:</strong> ${dados.height / 10} m</p>
            <p><strong>Peso:</strong> ${dados.weight / 10} kg</p>
        `;
    } catch (erro) {
        pokemonContainer.innerHTML = `<p class="erro">${erro.message}</p>`;
    }
}

// ==========================================
// 8. FOTO DE CACHORRO (DOG API)
// ==========================================
const cachorroContainer = document.getElementById('cachorro-conteudo');
const btnOutraFoto = document.getElementById('btn-outra-foto');

async function carregarCachorro() {
    cachorroContainer.innerHTML = '<p class="loading">Buscando foto...</p>';
    const url = 'https://dog.ceo/api/breeds/image/random';

    try {
        const resposta = await fetch(url);
        if (!resposta.ok) {
            throw new Error('Erro ao buscar a foto.');
        }

        const dados = await resposta.json();
        cachorroContainer.innerHTML = `<img src="${dados.message}" alt="Foto de cachorro">`;
    } catch (erro) {
        cachorroContainer.innerHTML = `<p class="erro">Falha: ${erro.message}</p>`;
    }
}

// Eventos dos novos cards
btnBuscarPokemon.addEventListener('click', function () { buscarPokemon(); });
btnOutraFoto.addEventListener('click', carregarCachorro);
btnAtualizar.addEventListener('click', function () {
    carregarMoedas();
    carregarFeriados();
});

// Carrega os novos cards ao abrir a página
carregarMoedas();
carregarFeriados();
buscarPokemon('pikachu');
carregarCachorro();

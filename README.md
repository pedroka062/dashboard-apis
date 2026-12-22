# Dashboard com APIs

Trabalho prático de dashboard web responsivo, feito a partir do código base da Aula 4.

## Como abrir

Extraia o arquivo zip, abra a pasta do projeto e dê dois cliques no `index.html`.
Ele abre no navegador e carrega os dados automaticamente. É preciso estar conectado à internet.

## APIs utilizadas

- **Open-Meteo** - clima atual com seletor de cidade (Goiânia, São Paulo, Rio de Janeiro e outras)
- **BrasilAPI** - consulta de CEP e próximos feriados
- **AwesomeAPI** - cotação do dólar, euro e bitcoin
- **PokéAPI** - busca de Pokémon pelo nome
- **Dog API** - foto aleatória de cachorro

## O que o projeto tem

- Layout responsivo com CSS Grid e Flexbox
- Consumo de APIs com `fetch`, `async/await` e `try/catch`
- Mensagens de carregamento (loading) e de erro
- Cards interativos: seletor de cidade no clima, busca de CEP, busca de Pokémon e botão de outra foto
- Modo escuro salvando a preferência no `localStorage`

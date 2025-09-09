'use strict'

async function buscarImagens (raca) {
    const url = `https://dog.ceo/api/breed/${raca}/images`
    const response = await fetch(url)
    const imagens = await response.json()
    return imagens.message
}

function criarCard(url){
    const container = document.getElementById('container')
    const imagem = document.createElement('img')

    imagem.className = 'imagem'

    imagem.src = url

    container.appendChild(imagem)
}

async function pesquisarImagens() {
    const input = document.getElementById('pesquisa').value.trim().toLowerCase();
    const container = document.getElementById('container');

    container.innerHTML = '';

    const imagens = await buscarImagens(input);

    imagens.forEach(url => criarCard(url));
    
}

document.getElementById('pesquisa').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        pesquisarImagens();
    }
});

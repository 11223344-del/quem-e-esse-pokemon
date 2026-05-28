const botao = document.getElementById("revelar");
const imagem = document.getElementById("pokemonImg");
const input = document.getElementById("palpite");

const nome = document.getElementById("nomePokemon");
const tipo = document.getElementById("tipoPokemon");

const nomePokemon = "pikachu";

botao.addEventListener("click", function(){

    imagem.classList.remove("silhueta");

    nome.innerText = "Pikachu";
    tipo.innerText = "Tipo: Elétrico";

    if(input.value.toLowerCase() === nomePokemon){
        alert("Parabéns! Você acertou o Pokémon!");
    } else {
        alert("Você errou!");
    }

});
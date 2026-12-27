const pedir = document.querySelectorAll('.btn');
const visor = document.querySelector('#valor');
const apagar = document.querySelector('.btn-limpar')

let contador = 0; // Fica fora do loop para não zerar a cada clique

pedir.forEach((botao) => {
  botao.addEventListener('click', (e) => {
    contador++; // Aumenta 1 no valor atual
    visor.textContent = `Pedidos: ${contador}`; // Atualiza o número na tela
  });
});

apagar.addEventListener('click', () => {
  contador = 0;
  visor.textContent = `Pedidos: ${contador}`;
});
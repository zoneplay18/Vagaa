const pedir = document.querySelectorAll('.btn');
const visor = document.querySelector('#valor');
const apagar = document.querySelector('.btn-limpar')
const email = document.getElementById('email')
const email_error = document.getElementById('email_error')
const form = document.getElementById('form')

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



form.addEventListener('submit', (e) => {
  e.preventDefault();

  var email_valido = /^([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/;

  if(email.value === '' || email.value == null) {
    email_error.innerHTML = "Digite seu Email";
    email_error.style.color = '#ff8a80';
  }

  else if(!email.value.match(email_valido)) {
    email_error.innerHTML= "Email Invalido";
    email_error.style.color = '#ff8a80';
  }

  else{
    email_error.innerHTML = "Email Válido";
    email_error.style.color = '#9be7a8';
  }
   
})







const cafe = [
  { nome: 'Espresso', preco: 8 },
  { nome: 'Cappuccino', preco: 14 },
  { nome: 'Coado', preco: 10 },
]

const nomescafe = cafe.map((nomes) => nomes.nome);

console.log(nomescafe)

const atedez = cafe.filter((precos) => {
  return (precos.preco <= 10);
});

console.log(atedez)

const somadosprecos = cafe.reduce((acc, item) => {
  return acc + item.preco;
}, 0)

console.log(somadosprecos)
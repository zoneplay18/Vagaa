const pedir = document.querySelectorAll('.btn');
const visor = document.querySelector('#valor');
const apagar = document.querySelector('.btn-limpar')
const email = document.getElementById('email')
const email_error = document.getElementById('email_error')
const form = document.getElementById('form')
const cardapio = document.querySelector('#cardapio-api')
const favorito_input = document.querySelector('#favorito-input')
const btn_favorito = document.querySelector('#btn-favorito')
const lista_favorito = document.querySelector('#lista-favorito')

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

async function chamarApi() {
  try {
  const resposta = await fetch('https://api.sampleapis.com/coffee/hot')
  const cafes = await resposta.json()
  const primeiros = cafes.slice(0, 6)
  const cafeses = primeiros.map((cafe) => `<article class="cafe-api"><h3>${cafe.title}</h3><p>${cafe.ingredients.join(', ')}</p></article>`)
  console.log(cafeses)
  cardapio.innerHTML = cafeses.join('')
  } catch (error) {
    cardapio.innerHTML = '<p>Não foi possível carregar o cardápio agora. Tente de novo mais tarde.</p>'
    console.log(error)
  }
}

chamarApi()

let favoritos = []

const getFavoritos = localStorage.getItem("favoritos")

const favoritosoOBJ = JSON.parse(getFavoritos)

favoritos = favoritosoOBJ || []

console.log(favoritosoOBJ)

btn_favorito.addEventListener('click', (e) => {
  const texto = favorito_input.value.trim()
  if(texto === '') {
    return
  }
  favoritos.push(texto);
  localStorage.setItem("favoritos", JSON.stringify(favoritos));
  mostrarLista()  
  console.log(favoritos)


  favorito_input.value=""
    
})


function mostrarLista() {
  const lista = favoritos.map((cafes) => `<li> ${cafes}</li>`)
  lista_favorito.innerHTML = lista.join('') 
}

mostrarLista()
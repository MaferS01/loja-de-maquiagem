let carrinho = [];


function adicionarCarrinho(nome, preco) {
carrinho.push({nome, preco});
renderCarrinho();
}


function renderCarrinho() {
const lista = document.getElementById('listaCarrinho');
const totalEl = document.getElementById('total');
lista.innerHTML = '';
let total = 0;


carrinho.forEach(item => {
const li = document.createElement('li');
li.textContent = `${item.nome} - R$ ${item.preco},00`;
lista.appendChild(li);
total += item.preco;
});


totalEl.textContent = `Total: R$ ${total},00`;
}
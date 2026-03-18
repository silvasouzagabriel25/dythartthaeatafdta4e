let produtos = []

fetch("dados.json")
.then(res => res.json())
.then(data => {

produtos = data

mostrarProdutos()

criarGrafico()

})

// Função para mostrar produtos:
function mostrarProdutos(){

let area = document.getElementById("produtos")

area.innerHTML=""

produtos.forEach(p => {

area.innerHTML += `
<p>${p.nome} - Estoque: ${p.estoque}</p>
`

})

}

// Explique:
// Aqui carregamos os produtos da mercearia.
// Fluxo para explicar aos alunos:
// Arquivo JSON
//     ↓
// JavaScript
//     ↓
// Tela do site
function buscarProduto(){

let texto = document
.getElementById("busca")
.value
.toLowerCase()

let area = document.getElementById("produtos")

area.innerHTML=""

produtos
.filter(p => p.nome.toLowerCase().includes(texto))
.forEach(p => {

area.innerHTML += `
<p>${p.nome} - Estoque: ${p.estoque}</p>
`

})

}

function criarGrafico(){

let nomes = produtos.map(p => p.nome)

let valores = produtos.map(p => p.estoque)

new Chart(
document.getElementById("grafico"),
{
type:"bar",

data:{

labels: nomes,

datasets:[{
label:"Estoque",
data: valores
}]

}

})

}

// Produtos
//  ↓
// Números de estoque
//  ↓
// Gráfico
if("serviceWorker" in navigator){

navigator.serviceWorker
.register("service-worker.js")

}

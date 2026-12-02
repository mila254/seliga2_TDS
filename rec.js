
//G3: Julia, Iara e Camila
//Tema: Loja de informática

//Exercícios 
// 1. Criando 6 variáveis (string, number e boolean)

const nomeDaLoja = "InfoGames";
const produto = "tablet";
const precoDoProduto = 2500;
let tabletQtdEstoque = 20;
const temDesconto = true;
const desconto = 10;

// 2. Saída Interpolada como uma etiqueta

console.log (`=== ETIQUETA DA ${nomeDaLoja} ===`)
console.log (`O produto ${produto}custa ${precoDoProduto} e temos apenas${tabletQtdEstoque}.`)

// 4. Adicione duas condicionais entre as variáveis e a saída

if (temDesconto) {
    console.log (` O produto ${produto} está com desconto de ${desconto}%.`);
} else {
    console.log (` O produto ${produto} produto não possui desconto.`);
    }

   // 3. Adicione dois operadores aritmeticos (+, -, /,*)
    const valorTotal = precoDoProduto - ((desconto/100) * precoDoProduto);
    console.log (` O produto ${produto} com desconto custa ${valorTotal}.`);


    //5. Criar uma lista (array) com 6 itens 
const listaDeProdutos = [ "Tablet", "Celular", "Carregador", "Fone de Ouvido", "Notebook", "Mouse"];

   // 6. Criar uma saída para informar um item na lista
console.log (`Nesta loja também vendemos ${listaDeProdutos[1]}`);

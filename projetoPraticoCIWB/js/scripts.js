window.onload = principal; // quando a pag terminar de carregar, chama a funcao principal

let pontuacao; // pontuacao acumulada do jogador
let tamanhoFonte = 16; // tamanho da fonte em pixels no padrao de 16px
let temaEscuro = false; // false=tema claro e true=tema escuro

// inicio das funcoes=======

function principal() {
  // formulario pra identifiaccao
  let form = document.getElementById("form1");
  form.noValidate = true; // desativa as mensagens automaticas do navegador
  form.onsubmit = validarDados; // botao Jogar chama a validacao

  // botoes de pedra, papel e tesoura pro usuario escolher
  document.getElementById("btnPedra").onclick = jogarPedra;
  document.getElementById("btnPapel").onclick = jogarPapel;
  document.getElementById("btnTesoura").onclick = jogarTesoura;

  // botao para trocar de jogador
  document.getElementById("btnNovoJogador").onclick = novoJogador;

  // alterar o tamanho da fonte
  document.getElementById("btnAumentarFonte").onclick = aumentarFonte;
  document.getElementById("btnDiminuirFonte").onclick = diminuirFonte;
  document.getElementById("btnTema").onclick = alternarTema;

  carregarDados();
}

function carregarDados() {
  // getItem recupera o valor salvoe se nao tiver nada salvo ele retorna null
  let nomeSalvo = localStorage.getItem("nome");

  // a pontuacao vai ser salva como texto, por isso o parseInt para fazer o texto virar num e se nn tiver pontos salvos ele comeca com 0
  pontuacao = parseInt(localStorage.getItem("pontuacao")) || 0;
  // number --> tranforma a string em numero, getItem --> busca a pontuacao pela chave dela, se nn tiver nada retorna null, || 0 --> comeca em 0 se pontuacao=null 

  if (nomeSalvo != null) {
    mostrarJogo(nomeSalvo); // se existe um jogador salvo com aquele nome vai direto para a partida
  }
  else {
    mostrarIdentificacao(); // se nn tiver ngm salvo so chama o form de identificacao
  }
}

function salvarPontuacao() {
  localStorage.setItem("pontuacao", pontuacao); // o localstorage que e o armazenamento do navegador chama o setitem que armazena a chave-par no localStorage
  // setItem("blabla0", blabla1) --> blabla0 e a chave -> onde o valor fica, e blabla1 e a variavel local daqui, o que tiver salvonela no momento e o que sera exibido
  // localstorage salva td como string, entao o que for exibido e o texto que representa a pontuacao
}

// essa funcao apaga os dados setados abaixo do jogador atual para o proximo comecar zerado
function novoJogador() {
  localStorage.removeItem("nome"); // apaga a chave e o valor que esta nela
  localStorage.removeItem("pontuacao"); // ctrlC, ctrlV comentario da linha 56
  pontuacao = 0; // inicia a pontuacao em 0
  document.getElementById("nome").value = ""; //chama o nome digitado pelo jogador pelo id dele no index e apaga 
  document.getElementById("resultado").innerHTML = ""; // ctrlC ctrlV comentario da linha 58
  mostrarIdentificacao(); // chama o formulario de identificacao
}

function validarDados() {
  let form = document.getElementById("form1");
  let elementos = form.elements; // lista dos campos do form

  // string vazia limpa mensagens de erro anteriores e faz o campo voltar a ser considerado valido
  for (let i = 0; i < elementos.length; i++) {
    elementos[i].setCustomValidity("");
  }

  validarNome(); // define a mensagem de erro personalizada se precisar

  // reportValidity mostra a mensagem do campo errado e retorna true se tudo estiver valido
  if (form.reportValidity() == true) {
    let nome = document.getElementById("nome").value;
    localStorage.setItem("nome", nome); // salva o nome do jogador
    salvarPontuacao(); // salva a pontuacao inicial
    mostrarJogo(nome);
  }

  return false; // para nao submeter o formulario/nn carregar a pagina
}

function validarNome() {
  let campoNome = document.getElementById("nome"); // pega o que ta armazenado em nome e salva na var campoNome
  let padrao = /^[a-zA-ZáàâãéêíóôõúçÁÀÂÃÉÊÍÓÔÕÚÇ]{3,}(\s[a-zA-ZáàâãéêíóôõúçÁÀÂÃÉÊÍÓÔÕÚÇ]+)*$/;

  // funcao test retorna true se o texto segue o padrao definido na regex
  if (padrao.test(campoNome.value) == false) { // so entra nesse if se o padrao nn ta sendo seguido, se tiver nem passa aq
    campoNome.setCustomValidity("O nome deve ter apenas letras e no mínimo 3 letras na primeira palavra");
  }
}

function mostrarIdentificacao() {
  // style.display = "none" --> esconde o elemento "block" mostra
  document.getElementById("identificacao").style.display = "block";// procura o elemento identificacao e define o display como block ( padrao css do navegador) mostrando ele na tela
  document.getElementById("jogo").style.display = "none"; // proc o elemento jogo e define o display como none e esconde a secao da partida
}

function mostrarJogo(nome) {
  document.getElementById("identificacao").style.display = "none"; // esconde a parte de se identificar
  document.getElementById("jogo").style.display = "block"; // mostra a secao da partida / troca o none por block

  // exibe o nome e a pontuacao do jogador durante a partida
  document.getElementById("nomeJogador").innerHTML = nome;
  document.getElementById("pontuacao").innerHTML = pontuacao;
}

// cada botao chama sua propria funcao e todas usam a jogar mudando so a escolha
function jogarPedra() {
  jogar("pedra");
}

function jogarPapel() {
  jogar("papel");
}

function jogarTesoura() {
  jogar("tesoura");
}

function jogar(escolhaJogador) {
  let escolhaComputador = sortearJogada();
  let resultado = verificarResultado(escolhaJogador, escolhaComputador); // compara as duas e ve quem ganhou

  atualizarPontuacao(resultado); // soma os pontos de acordo com o resultado

  // mostra na tela o que cada um escolheu e o resultado
  document.getElementById("resultado").innerHTML =
    "Você escolheu " + escolhaJogador +
    " e o computador escolheu " + escolhaComputador +
    ". Resultado: " + resultado + "!";
}

function sortearJogada() {
  // vetor com as 3 opcoes--> pos 0, 1, 2
  let opcoes = ["pedra", "papel", "tesoura"];
  let indice = gerarNumero(0, 2); // sorteia uma posicao do vetor 
  return opcoes[indice]; // retorna o indice referente ao que foi escolhido
}

function gerarNumero(min, max) {
  return Math.floor(Math.random() * (max + 1 - min)) + min; // formula pra geral numero aleatorio
}

function verificarResultado(jogador, computador) { // regras de empate e desempate
  if (jogador == computador) { // se escolhas iguais...
    return "empate";
  }
  else if ((jogador == "pedra" && computador == "tesoura") || // opcoes onde o usuario ganha
           (jogador == "tesoura" && computador == "papel") ||
           (jogador == "papel" && computador == "pedra")) {
    return "vitória"; // vitoria do jogados
  }
  else {
    return "derrota"; // se todas as opcoes sao fakes o computador que ganhou
  }
}

function atualizarPontuacao(resultado) { // vitoria --> 3 empate --> 1, se perder e 0
  if (resultado == "vitória") {
    pontuacao = pontuacao + 3;
  }
  else if (resultado == "empate") {
    pontuacao = pontuacao + 1;
  }

  salvarPontuacao(); // guarda a nova pontuacao no localStorage
  document.getElementById("pontuacao").innerHTML = pontuacao;
}

function aumentarFonte() {
  if (tamanhoFonte < 32) { // limite maximo para nn quebrar a pag
    tamanhoFonte = tamanhoFonte + 2;
    aplicarFonte();
  }
}

function diminuirFonte() {
  if (tamanhoFonte > 10) { // limite min para manter a leitura
    tamanhoFonte = tamanhoFonte - 2;
    aplicarFonte();
  }
}

function aplicarFonte() {
  document.body.style.fontSize = tamanhoFonte + "px"; // altera o estilo direto pelo JS

  // botoes e campos nn herdam a fonte do body ent usa querySelectorAll para alterar todos eles tbm
  let campos = document.querySelectorAll("button, input");
  for (let i = 0; i < campos.length; i++) {
    campos[i].style.fontSize = tamanhoFonte + "px";
  }
}

function alternarTema() {
  if (temaEscuro == false) {
    // muda para o tema escuro
    document.body.style.backgroundColor = "black";
    document.body.style.color = "white";
    temaEscuro = true;
  }
  else { // volta para o tema claro
    document.body.style.backgroundColor = "white";
    document.body.style.color = "black";
    temaEscuro = false;
  }
}

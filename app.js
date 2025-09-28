  //Jogo Do Número Secreto 2.0
let listaNumeroSorteado = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumero();
let tentativas = 1;
console.log(numeroSecreto);
console.log(tentativas);

function exibirTextoTela(tag , texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
     if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
}
function mensagemInicial(){
    exibirTextoTela("h1" , "Jogo do número secreto");
    exibirTextoTela("p" , "Digite um número de 1 a 10");
}

exibirTextoTela("h1" , "Jogo do número secreto");
exibirTextoTela("p" , "Digite um número de 1 a 10");

function verificarChute(){
    let chute = document.querySelector("input").value;
    if (chute == numeroSecreto){
        exibirTextoTela ("h1" , "Acertou!!");
        exibirTextoTela ("p" , "Você acertou o número secreto !!");
        let palavraTentativas = tentativas > 1 ? "Tentativas" : "Tentativa";
        let mensagemTentativas = `Você descobriu o número secreto com ${tentativas} ${palavraTentativas}`;
        exibirTextoTela("p" , `${mensagemTentativas}`);
        document.getElementById ("reiniciar").removeAttribute ("disabled");
    } else {
        if (chute > numeroSecreto){
            exibirTextoTela("p" , "O Número secreto é menor");
        } else if (chute < numeroSecreto){
            exibirTextoTela("p" , "O Número secreto é maior");
        }
        tentativas++;
        limparCampo()
    }
}
function gerarNumero() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeElementosLista = listaNumeroSorteado.length;
    if (quantidadeElementosLista == numeroLimite ) {
        listaNumeroSorteado = [];
    }
    if (listaNumeroSorteado.includes(numeroEscolhido)){
        return gerarNumero();
    } else {
        listaNumeroSorteado.push(numeroEscolhido);
        console.log (listaNumeroSorteado);
        return numeroEscolhido;
    }
}
function limparCampo() {
    chute = document.querySelector("input");
    chute.value = "";
}
function reiniciarJogo(){
    numeroSecreto = gerarNumero();
    limparCampo();
    tentativas = 1;
    mensagemInicial();
    console.log (numeroSecreto);
    console.log (tentativas);
    document.getElementById("reiniciar").setAttribute ("disabled" , true);
}
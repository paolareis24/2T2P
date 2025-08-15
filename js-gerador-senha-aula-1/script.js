const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Doce ou salgado?",
        alternativas: [
            {
                texto: "salgado!",
                afirmacao: ""
            },
            {
                texto: "doce!",
                afirmacao: ""
            }
        ]
    },
    {
        enunciado: "Sertanejo ou Funk?",
        alternativas: [
            {
                texto: "Sertanejo",
                afirmacao: ""
            },
            {
                texto: "Funk",
                afirmacao: ""
            }
        ]
    },
    {
        enunciado: "",
        alternativas: [
            {
                texto: "Dia",
                afirmacao: ""
            },
            {
                texto: "Noite",
                afirmacao: ""
            }
        ]
    },
    {
        enunciado: "Instagram ou Tik Tok?",
        alternativas: [
            {
                texto: "Instagram.",
                afirmacao: ""
            },
            {
                texto: "Tik tok",
                afirmacao: ""
            }
        ]
    },
    {
        enunciado: "Cavalgada ou Rodeio?",
        alternativas: [
            {
                texto: "Rodeio",
                afirmacao: ""
            },
            {
                texto: "Cavalgada",
                afirmacao: ""
            }
        ]
    },
];


let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "NOSSAAA, Você é repleto de personalidade!";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();
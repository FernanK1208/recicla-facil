const perguntas = [
    {
        pergunta: "Qual material deve ser descartado na lixeira azul?",
        opcoes: ["Plástico", "Papel", "Vidro", "Metal"],
        resposta: 1,
        explicacao: "A lixeira azul é destinada ao papel e papelão."
    },
    {
        pergunta: "Qual é a cor da lixeira destinada ao vidro?",
        opcoes: ["Vermelha", "Amarela", "Verde", "Azul"],
        resposta: 2,
        explicacao: "A cor verde identifica a coleta de vidro."
    },
    {
        pergunta: "O que significa reutilizar?",
        opcoes: [
            "Jogar fora",
            "Queimar",
            "Usar novamente",
            "Enterrar"
        ],
        resposta: 2,
        explicacao: "Reutilizar significa aproveitar um material novamente."
    },
    {
        pergunta: "Qual ODS trata do consumo responsável?",
        opcoes: [
            "ODS 5",
            "ODS 12",
            "ODS 2",
            "ODS 15"
        ],
        resposta: 1,
        explicacao: "A ODS 12 trata do consumo e produção responsáveis."
    },
    {
        pergunta: "Qual atitude ajuda o meio ambiente?",
        opcoes: [
            "Misturar todos os resíduos",
            "Jogar lixo nas ruas",
            "Queimar plástico",
            "Separar os materiais recicláveis"
        ],
        resposta: 3,
        explicacao: "Separar os materiais facilita a coleta seletiva."
    }
];

let perguntaAtual = 0;
let pontuacao = 0;
let respondida = false;

const perguntaElemento = document.getElementById("pergunta");
const opcoesElemento = document.getElementById("opcoes");
const contadorElemento = document.getElementById("contador");
const feedbackElemento = document.getElementById("feedback");
const proximoBotao = document.getElementById("proximo");
const resultadoElemento = document.getElementById("resultado");

function mostrarPergunta() {
    respondida = false;

    const atual = perguntas[perguntaAtual];

    contadorElemento.textContent =
        `Pergunta ${perguntaAtual + 1} de ${perguntas.length}`;

    perguntaElemento.textContent = atual.pergunta;

    opcoesElemento.innerHTML = "";
    feedbackElemento.textContent = "";
    proximoBotao.hidden = true;

    atual.opcoes.forEach((opcao, indice) => {
        const botao = document.createElement("button");

        botao.className = "opcao";
        botao.textContent = opcao;

        botao.addEventListener("click", () => {
            verificarResposta(indice, botao);
        });

        opcoesElemento.appendChild(botao);
    });
}

function verificarResposta(indice, botaoSelecionado) {
    if (respondida) return;

    respondida = true;

    const atual = perguntas[perguntaAtual];
    const botoes = opcoesElemento.querySelectorAll(".opcao");

    botoes.forEach((botao, indiceBotao) => {
        botao.disabled = true;

        if (indiceBotao === atual.resposta) {
            botao.classList.add("correta");
        }
    });

    if (indice === atual.resposta) {
        pontuacao++;
        feedbackElemento.textContent =
            "Muito bem! " + atual.explicacao;
    } else {
        botaoSelecionado.classList.add("errada");
        feedbackElemento.textContent =
            "Quase! " + atual.explicacao;
    }

    proximoBotao.hidden = false;

    proximoBotao.textContent =
        perguntaAtual === perguntas.length - 1
            ? "Ver resultado"
            : "Próxima pergunta";
}

function proximaPergunta() {
    perguntaAtual++;

    if (perguntaAtual < perguntas.length) {
        mostrarPergunta();
    } else {
        mostrarResultado();
    }
}

function mostrarResultado() {
    perguntaElemento.textContent = "Quiz finalizado!";
    contadorElemento.textContent = "Resultado final";

    opcoesElemento.innerHTML = "";
    feedbackElemento.textContent = "";

    proximoBotao.hidden = true;

    resultadoElemento.textContent =
        `Você acertou ${pontuacao} de ${perguntas.length} perguntas!`;

    const reiniciar = document.createElement("button");

    reiniciar.className = "btn";
    reiniciar.textContent = "Refazer quiz";

    reiniciar.addEventListener("click", reiniciarQuiz);

    opcoesElemento.appendChild(reiniciar);
}

function reiniciarQuiz() {
    perguntaAtual = 0;
    pontuacao = 0;
    resultadoElemento.textContent = "";

    mostrarPergunta();
}

proximoBotao.addEventListener("click", proximaPergunta);

mostrarPergunta();

// Acessibilidade no site

const accessibilityButton = document.getElementById("accessibilityButton");
const accessibilityMenu = document.getElementById("accessibilityMenu");

const increaseFont = document.getElementById("increaseFont");
const decreaseFont = document.getElementById("decreaseFont");
const highContrast = document.getElementById("highContrast");
const resetAccessibility = document.getElementById("resetAccessibility");

let fontSize = 100;

accessibilityButton.addEventListener("click", () => {
    const isOpen = !accessibilityMenu.hidden;

    accessibilityMenu.hidden = isOpen;
    accessibilityButton.setAttribute("aria-expanded", String(!isOpen));
});


increaseFont.addEventListener("click", () => {
    if (fontSize < 150) {
        fontSize += 10;
        document.documentElement.style.fontSize = fontSize + "%";
    }
});

decreaseFont.addEventListener("click", () => {
    if (fontSize > 80) {
        fontSize -= 10;
        document.documentElement.style.fontSize = fontSize + "%";
    }
});

    if (fontSize > 80) {
        fontSize -= 10;
        document.documentElement.style.fontSize = fontSize + "%";
    }

highContrast.addEventListener("click", () => {
    document.body.classList.toggle("high-contrast");
});

resetAccessibility.addEventListener("click", () => {
    fontSize = 100;
    document.documentElement.style.fontSize = "100%";
    document.body.classList.remove("high-contrast");
});
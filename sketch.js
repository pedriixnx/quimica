// ======================================================
// COPA QUÍMICA
// JOGO EDUCATIVO - P5.JS
// ======================================================

// ==============================
// PERGUNTAS
// ==============================

const perguntas = [

    {
        categoria: "⚽ BOLA",
        pergunta:
            "Muitas bolas modernas possuem materiais poliméricos. O que é um polímero?",

        alternativas: [
            "Um metal puro formado por cristais",
            "Uma macromolécula formada por unidades repetidas",
            "Um gás usado para inflar a bola",
            "Um sal dissolvido em água"
        ],

        correta: 1,

        explicacao:
            "Polímeros são macromoléculas formadas por unidades menores que se repetem. Poliuretano e PVC são exemplos de materiais poliméricos."
    },

    {

        categoria: "🟢 BORRACHA",

        pergunta:
            "A borracha utilizada em bolas esportivas pertence principalmente à classe dos:",

        alternativas: [
            "Elastômeros",
            "Metais alcalinos",
            "Vidros",
            "Gases nobres"
        ],

        correta: 0,

        explicacao:
            "A borracha é um elastômero, ou seja, um polímero que pode sofrer deformação e retornar aproximadamente à sua forma original."
    },

    {

        categoria: "🥅 REDE",

        pergunta:
            "As redes esportivas podem ser fabricadas com nylon. Quimicamente, o nylon pertence à família das:",

        alternativas: [
            "Poliamidas",
            "Cerâmicas",
            "Ligas metálicas",
            "Proteínas naturais"
        ],

        correta: 0,

        explicacao:
            "O nylon é uma poliamida. Ele é um polímero muito utilizado em redes por apresentar boa resistência e durabilidade."
    },

    {

        categoria: "👕 UNIFORME",

        pergunta:
            "O poliéster é muito utilizado na fabricação de uniformes esportivos porque:",

        alternativas: [
            "É um metal extremamente leve",
            "É um polímero que pode formar fibras resistentes",
            "É um gás que absorve o suor",
            "É sempre um material biodegradável"
        ],

        correta: 1,

        explicacao:
            "O poliéster é um polímero que pode ser transformado em fibras. Ele apresenta boa resistência e é muito utilizado pela indústria têxtil."
    },

    {

        categoria: "🧪 POLIMERIZAÇÃO",

        pergunta:
            "Como é chamado o processo químico de formação de um polímero a partir de moléculas menores?",

        alternativas: [
            "Combustão",
            "Polimerização",
            "Decantação",
            "Neutralização"
        ],

        correta: 1,

        explicacao:
            "Polimerização é o processo no qual moléculas menores, chamadas monômeros, são ligadas formando cadeias poliméricas."
    },

    {

        categoria: "🏆 TROFÉU",

        pergunta:
            "O troféu da Copa do Mundo da FIFA é produzido em ouro 18 quilates. O que significa 18 quilates?",

        alternativas: [
            "18% de ouro",
            "Uma medida relacionada à pureza do ouro",
            "18 kg de ouro",
            "18 átomos de ouro"
        ],

        correta: 1,

        explicacao:
            "No sistema de quilates, 24 quilates corresponde ao ouro praticamente puro. Ouro 18 quilates possui 18 partes de ouro em 24, aproximadamente 75%."
    },

    {

        categoria: "🟩 MALAQUITA",

        pergunta:
            "A base do troféu da Copa do Mundo possui malaquita. Esse mineral é uma importante fonte de qual elemento?",

        alternativas: [
            "Cobre",
            "Ferro",
            "Alumínio",
            "Sódio"
        ],

        correta: 0,

        explicacao:
            "A malaquita é um mineral de cobre. Sua fórmula química é Cu₂CO₃(OH)₂ e sua característica cor verde é bastante conhecida."
    },

    {

        categoria: "🥇 MEDALHAS",

        pergunta:
            "O que é uma liga metálica?",

        alternativas: [
            "Uma mistura envolvendo metais e/ou outros elementos que apresenta propriedades metálicas",
            "Um polímero feito de açúcar",
            "Um elemento químico puro",
            "Uma mistura exclusivamente de gases"
        ],

        correta: 0,

        explicacao:
            "Ligas metálicas são materiais produzidos pela combinação de elementos, geralmente envolvendo um ou mais metais, para obter propriedades específicas."
    },

    {

        categoria: "⚙️ CORROSÃO",

        pergunta:
            "Qual situação pode favorecer a corrosão de muitos metais?",

        alternativas: [
            "Contato com oxigênio e umidade",
            "Ambiente totalmente seco",
            "Guardar o metal protegido",
            "Reduzir o contato com água"
        ],

        correta: 0,

        explicacao:
            "Oxigênio e água podem participar de processos eletroquímicos que levam à oxidação dos metais. Por isso, a umidade favorece a corrosão de muitos materiais."
    },

    {

        categoria: "🏆 DESAFIO FINAL",

        pergunta:
            "Qual alternativa relaciona corretamente materiais e aplicações no futebol?",

        alternativas: [
            "Nylon → rede | Poliéster → uniforme | Liga metálica → medalha",

            "Cobre puro → camisa | Nylon → troféu | Vidro → rede",

            "Ouro → uniforme | Poliéster → medalha | Gás → rede",

            "Malaquita → camisa | Borracha → medalha | Nylon → troféu"
        ],

        correta: 0,

        explicacao:
            "O nylon pode ser usado em redes, o poliéster é muito utilizado em uniformes e ligas metálicas são importantes na fabricação de diversos objetos metálicos."
    }

];


// ==============================
// VARIÁVEIS
// ==============================

let perguntaAtual = 0;

let pontos = 0;

let acertos = 0;

let respondeu = false;


// ==============================
// P5.JS
// ==============================

function setup() {

    let canvas = createCanvas(1000, 300);

    canvas.parent("canvas-container");

    canvas.style("display", "block");

}


function draw() {

    desenharEstadio();

    desenharBola(
        width - 180,
        height / 2,
        65
    );

    desenharTrofeu(
        150,
        height / 2 + 30
    );

}


// ==============================
// ESTÁDIO
// ==============================

function desenharEstadio() {

    background("#06331f");

    // Arquibancadas

    for (let i = 0; i < 5; i++) {

        fill(
            5 + i * 4,
            55 + i * 8,
            35 + i * 5
        );

        rect(
            0,
            i * 35,
            width,
            35
        );
    }


    // Campo

    fill("#158447");

    rect(
        0,
        175,
        width,
        125
    );


    // Linhas

    stroke(255, 255, 255, 180);

    strokeWeight(3);

    noFill();

    rect(
        30,
        195,
        width - 60,
        80
    );

    line(
        width / 2,
        195,
        width / 2,
        275
    );

    circle(
        width / 2,
        235,
        50
    );


    // Texto

    noStroke();

    fill("#ffd83d");

    textSize(30);

    textStyle(BOLD);

    text(
        "COPA QUÍMICA",
        30,
        55
    );

    textStyle(NORMAL);

    fill("white");

    textSize(15);

    text(
        "QUÍMICA + FUTEBOL",
        33,
        80
    );


    // Luzes do estádio

    for (let i = 0; i < 15; i++) {

        fill(255, 240, 150, 180);

        circle(
            40 + i * 65,
            15,
            4
        );
    }

}


// ==============================
// BOLA
// ==============================

function desenharBola(x, y, tamanho) {

    push();

    translate(x, y);

    fill("#f5f5f5");

    stroke("#222");

    strokeWeight(3);

    circle(
        0,
        0,
        tamanho
    );


    fill("#222");

    beginShape();

    for (let i = 0; i < 5; i++) {

        let angulo =
            -PI / 2 +
            i * TWO_PI / 5;

        vertex(
            cos(angulo) * 18,
            sin(angulo) * 18
        );
    }

    endShape(CLOSE);


    stroke("#222");

    strokeWeight(1.5);

    for (let i = 0; i < 5; i++) {

        let angulo =
            -PI / 2 +
            i * TWO_PI / 5;

        line(
            cos(angulo) * 18,
            sin(angulo) * 18,

            cos(angulo) * 30,
            sin(angulo) * 30
        );
    }

    pop();
}


// ==============================
// TROFÉU
// ==============================

function desenharTrofeu(x, y) {

    push();

    translate(x, y);

    // Base

    fill("#777");

    rect(
        -45,
        60,
        90,
        15,
        4
    );

    fill("#ffd83d");

    rect(
        -30,
        45,
        60,
        20,
        4
    );


    // Corpo

    beginShape();

    vertex(-38, -55);

    vertex(38, -55);

    vertex(25, 25);

    vertex(12, 45);

    vertex(-12, 45);

    vertex(-25, 25);

    endShape(CLOSE);


    // Alças

    noFill();

    stroke("#ffe77a");

    strokeWeight(7);

    arc(
        -35,
        -20,
        50,
        65,
        HALF_PI,
        PI + HALF_PI
    );

    arc(
        35,
        -20,
        50,
        65,
        -HALF_PI,
        HALF_PI
    );


    // Parte superior

    fill("#ffe77a");

    noStroke();

    ellipse(
        0,
        -52,
        18,
        22
    );

    pop();
}


// ==============================
// INICIAR
// ==============================

function iniciarJogo() {

    document
        .getElementById("tela-inicial")
        .classList.add("escondido");

    document
        .getElementById("resultado")
        .classList.add("escondido");

    document
        .getElementById("jogo")
        .classList.remove("escondido");

    carregarPergunta();

}


// ==============================
// CARREGAR PERGUNTA
// ==============================

function carregarPergunta() {

    respondeu = false;

    let q = perguntas[perguntaAtual];


    document.getElementById("categoria")
        .textContent = q.categoria;


    document.getElementById("pergunta")
        .textContent = q.pergunta;


    document.getElementById("fase")
        .textContent =
        `${perguntaAtual + 1}/${perguntas.length}`;


    document.getElementById("pontos")
        .textContent = pontos;


    document.getElementById("acertos")
        .textContent = acertos;


    document.getElementById("feedback")
        .textContent = "";


    document.getElementById("feedback")
        .className = "";


    document.getElementById("proxima")
        .classList.add("escondido");


    let area =
        document.getElementById("alternativas");


    area.innerHTML = "";


    q.alternativas.forEach(
        (alternativa, indice) => {

            let botao =
                document.createElement("button");

            botao.classList.add("alternativa");

            botao.textContent =
                `${String.fromCharCode(65 + indice)}) ${alternativa}`;


            botao.onclick =
                () => responder(indice);


            area.appendChild(botao);

        }
    );

}


// ==============================
// RESPONDER
// ==============================

function responder(indice) {

    if (respondeu) {
        return;
    }

    respondeu = true;


    let q = perguntas[perguntaAtual];


    let botoes =
        document.querySelectorAll(".alternativa");


    botoes.forEach(
        botao => {
            botao.disabled = true;
        }
    );


    // Mostrar resposta correta

    botoes[q.correta]
        .classList.add("correta");


    let feedback =
        document.getElementById("feedback");


    // ACERTO

    if (indice === q.correta) {

        pontos += 100;

        acertos++;


        feedback.className =
            "feedback-certo";


        feedback.innerHTML =
            `✅ <strong>ACERTOU!</strong><br><br>
            ${q.explicacao}`;


    }

    // ERRO

    else {

        pontos =
            Math.max(0, pontos - 30);


        botoes[indice]
            .classList.add("errada");


        feedback.className =
            "feedback-errado";


        feedback.innerHTML =
            `❌ <strong>ERROU!</strong><br><br>
            ${q.explicacao}`;
    }


    document.getElementById("pontos")
        .textContent = pontos;


    document.getElementById("acertos")
        .textContent = acertos;


    document.getElementById("proxima")
        .classList.remove("escondido");


    if (
        perguntaAtual ===
        perguntas.length - 1
    ) {

        document.getElementById("proxima")
            .textContent =
            "🏆 VER RESULTADO";

    } else {

        document.getElementById("proxima")
            .textContent =
            "PRÓXIMA PERGUNTA →";

    }

}


// ==============================
// PRÓXIMA
// ==============================

function proximaPergunta() {

    perguntaAtual++;


    if (
        perguntaAtual >=
        perguntas.length
    ) {

        mostrarResultado();

        return;
    }


    carregarPergunta();

}


// ==============================
// RESULTADO
// ==============================

function mostrarResultado() {

    document
        .getElementById("jogo")
        .classList.add("escondido");


    document
        .getElementById("resultado")
        .classList.remove("escondido");


    document.getElementById("pontuacao-final")
        .textContent = pontos;


    document.getElementById("acertos-final")
        .textContent =
        `${acertos}/${perguntas.length}`;


    let porcentagem =
        Math.round(
            (acertos / perguntas.length) * 100
        );


    document.getElementById("porcentagem")
        .textContent =
        `${porcentagem}%`;


    let mensagem;


    if (porcentagem >= 80) {

        mensagem =
            "🔥 Excelente! Você domina a química dos materiais utilizados no futebol.";

    }

    else if (porcentagem >= 60) {

        mensagem =
            "👏 Muito bom! Você já conhece bastante sobre a química presente no esporte.";

    }

    else {

        mensagem =
            "📚 Continue estudando! A química está presente em praticamente todos os materiais esportivos.";

    }


    document.getElementById("mensagem-final")
        .textContent = mensagem;

}


// ==============================
// REINICIAR
// ==============================

function reiniciarJogo() {

    perguntaAtual = 0;

    pontos = 0;

    acertos = 0;

    respondeu = false;


    document
        .getElementById("resultado")
        .classList.add("escondido");


    document
        .getElementById("tela-inicial")
        .classList.remove("escondido");


    document.getElementById("pontos")
        .textContent = "0";


    document.getElementById("acertos")
        .textContent = "0";


    document.getElementById("fase")
        .textContent = "1/10";

}
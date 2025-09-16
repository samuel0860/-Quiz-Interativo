const perguntas = [
  {
    pergunta: "Qual é a capital do Brasil?",
    opcoes: ["São Paulo", "Brasília", "Rio de Janeiro", "Salvador"],
    resposta: "Brasília",
  },
  {
    pergunta: "Quanto é 5 x 6?",
    opcoes: ["11", "30", "25", "36"],
    resposta: "30",
  },
  {
    pergunta: "Quem desenvolveu o JavaScript?",
    opcoes: ["Brendan Eich", "Bill Gates", "Elon Musk", "Linus Torvalds"],
    resposta: "Brendan Eich",
  },
  {
    pergunta: "Qual linguagem é usada para estilizar páginas web?",
    opcoes: ["Python", "HTML", "CSS", "C#"],
    resposta: "CSS",
  },
];

let indiceAtual = 0;
let pontuacao = 0;

function iniciarQuiz() {
  document.getElementById("telaInicial").classList.add("hidden");
  document.getElementById("telaQuiz").classList.remove("hidden");
  carregarPergunta();
}

function carregarPergunta() {
  const q = perguntas[indiceAtual];
  document.getElementById("pergunta").textContent = q.pergunta;
  const opcoesDiv = document.getElementById("opcoes");
  opcoesDiv.innerHTML = "";

  q.opcoes.forEach((opcao) => {
    const btn = document.createElement("div");
    btn.textContent = opcao;
    btn.className = "opcao";
    btn.onclick = () => verificarResposta(btn, q.resposta);
    opcoesDiv.appendChild(btn);
  });

  atualizarBarra();
}

function verificarResposta(btn, respostaCorreta) {
  const opcoes = document.querySelectorAll(".opcao");
  opcoes.forEach((o) => (o.style.pointerEvents = "none")); // desativa cliques

  if (btn.textContent === respostaCorreta) {
    btn.classList.add("correta");
    pontuacao++;
  } else {
    btn.classList.add("errada");
    opcoes.forEach((o) => {
      if (o.textContent === respostaCorreta) {
        o.classList.add("correta");
      }
    });
  }

  document.getElementById("nextBtn").classList.remove("hidden");
}

function proximaPergunta() {
  indiceAtual++;
  if (indiceAtual < perguntas.length) {
    document.getElementById("nextBtn").classList.add("hidden");
    carregarPergunta();
  } else {
    mostrarResultado();
  }
}

function mostrarResultado() {
  document.getElementById("telaQuiz").classList.add("hidden");
  document.getElementById("telaResultado").classList.remove("hidden");

  const mensagem = document.getElementById("mensagem");
  mensagem.textContent = `Você acertou ${pontuacao} de ${perguntas.length} perguntas! 🎉`;
}

function reiniciarQuiz() {
  indiceAtual = 0;
  pontuacao = 0;
  document.getElementById("telaResultado").classList.add("hidden");
  document.getElementById("telaInicial").classList.remove("hidden");
  document.getElementById("barra").style.width = "0%";
}

function atualizarBarra() {
  const progresso = (indiceAtual / perguntas.length) * 100;
  document.getElementById("barra").style.width = `${progresso}%`;
}

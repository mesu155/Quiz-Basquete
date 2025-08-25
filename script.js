const quiz = [
    {
        question: "Qual jogador é conhecido como 'King James'?",
        options: ["Kobe Bryant", "LeBron James", "Michael Jordan", "Stephen Curry"],
        answer: "LeBron James"
    },
    {
        question: "Quantos pontos vale um arremesso de 3 pontos?",
        options: ["2", "3", "1", "4"],
        answer: "3"
    },
    {
        question: "Qual time tem o maior número de títulos da NBA?",
        options: ["Boston Celtics", "Los Angeles Lakers", "Chicago Bulls", "Golden State Warriors"],
        answer: "Boston Celtics"
    },
    {
        question: "O que é um 'alley-oop'?",
        options: ["Um tipo de drible", "Uma enterrada feita após passe aéreo", "Uma falta técnica", "Um arremesso livre"],
        answer: "Uma enterrada feita após passe aéreo"
    },
    {
        question: "Quem é o maior cestinha da história da NBA?",
        options: ["Kareem Abdul-Jabbar", "LeBron James", "Michael Jordan", "Wilt Chamberlain"],
        answer: "LeBron James"
    },
    {
        question: "Quantos jogadores estão em quadra por time durante a partida?",
        options: ["5", "6", "4", "7"],
        answer: "5"
    },
    {
        question: "Qual país venceu a medalha de ouro em basquete masculino nas Olimpíadas de 2020?",
        options: ["EUA", "Espanha", "Argentina", "França"],
        answer: "EUA"
    }
];

let currentQuestion = 0;
let score = 0;

const welcomeScreen = document.getElementById("welcome-screen");
const startBtn = document.getElementById("start-btn");
const quizContainer = document.getElementById("quiz-container");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultContainer = document.getElementById("result-container");
const resultEl = document.getElementById("result");
const restartBtn = document.getElementById("restart-btn");

const popup = document.getElementById("popup");
const popupText = document.getElementById("popup-text");
const popupBtn = document.getElementById("popup-btn");

// Iniciar o jogo
startBtn.addEventListener("click", () => {
    welcomeScreen.style.display = "none";
    quizContainer.style.display = "block";
    showPopup("Bem-vindo ao Quiz de Basquete! Boa sorte!");
    loadQuestion();
});

restartBtn.addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;
    resultContainer.style.display = "none";
    quizContainer.style.display = "block";
    loadQuestion();
});

// Carregar perguntas
function loadQuestion() {
    const q = quiz[currentQuestion];
    questionEl.textContent = q.question;
    optionsEl.innerHTML = "";
    q.options.forEach(option => {
        const button = document.createElement("button");
        button.textContent = option;
        button.classList.add("option-btn");
        button.addEventListener("click", () => selectOption(option));
        optionsEl.appendChild(button);
    });
    nextBtn.style.display = "none";
}

// Selecionar opção
function selectOption(selected) {
    const correct = quiz[currentQuestion].answer;
    if (selected === correct) {
        score++;
        showPopup("✅ Acertou!");
    } else {
        showPopup(`❌ Errou! A resposta correta é: ${correct}`);
    }
    [...optionsEl.children].forEach(btn => btn.disabled = true);
    nextBtn.style.display = "block";
}

// Próxima pergunta
nextBtn.addEventListener("click", () => {
    currentQuestion++;
    if (currentQuestion < quiz.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

// Mostrar resultado final
function showResult() {
    quizContainer.style.display = "none";
    resultContainer.style.display = "block";
    resultEl.textContent = `Você acertou ${score} de ${quiz.length} perguntas! 🏀`;
}

// Função do popup
function showPopup(message) {
    popupText.textContent = message;
    popup.style.display = "flex";
}

popupBtn.addEventListener("click", () => {
    popup.style.display = "none";
});

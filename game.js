// 1. Data Structure
const quizData = [
    { q: "What does HTML stand for?", a: "A", options: ["HyperText Markup Language", "High Tech Modern Language", "Hyperlink Text Mode"], correct: "A" },
    { q: "Which property changes text color in CSS?", a: "B", options: ["font-style", "color", "background-color"], correct: "B" },
    { q: "Which keyword declares a constant in JS?", a: "C", options: ["var", "let", "const"], correct: "C" }
];

// 2. State Variables
let currentQuestionIndex = 0;
let score = 0;

// 3. DOM Elements
const questionText = document.getElementById('question-text');
const feedback = document.getElementById('feedback');
const scoreDisplay = document.getElementById('score');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const choiceBtns = document.querySelectorAll('.choice-btn');

// 4. Functions
function loadQuestion() {
    const current = quizData[currentQuestionIndex];
    questionText.innerText = current.q;
    feedback.innerText = "";
    nextBtn.classList.add('hidden');
    
    // Update button text labels based on options array
    choiceBtns.forEach((btn, index) => {
        btn.innerText = `${btn.getAttribute('data-choice')}: ${current.options[index]}`;
        btn.disabled = false;
    });
}

function handleChoice(e) {
    const selected = e.target.getAttribute('data-choice');
    const correct = quizData[currentQuestionIndex].correct;

    if (selected === correct) {
        score++;
        feedback.innerText = "Correct! 🎉";
        feedback.className = "correct";
    } else {
        feedback.innerText = `Wrong! It was ${correct}`;
        feedback.className = "incorrect";
    }

    scoreDisplay.innerText = score;
    choiceBtns.forEach(btn => btn.disabled = true); 
    // Prevent double clicking

    // Check if we are at the end
    if (currentQuestionIndex < quizData.length - 1) {
        nextBtn.classList.remove('hidden');
    } else {
        restartBtn.classList.remove('hidden');
    }
}

// 5. Event Listeners
choiceBtns.forEach(btn => btn.addEventListener('click', handleChoice));

nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    loadQuestion();
});

restartBtn.addEventListener('click', () => {
    score = 0;
    currentQuestionIndex = 0;
    scoreDisplay.innerText = score;
    restartBtn.classList.add('hidden');
    loadQuestion();
});

// Initial Start
loadQuestion();
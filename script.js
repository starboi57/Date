// DOM elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

const startButton = document.getElementById('start-btn');
const restartButton = document.getElementById('restart-btn');

const questionText = document.getElementById('question-text');
const answersContainer = document.getElementById('answers-container');

const currentQuestionSpan = document.getElementById('current-question');
const totalQuestionsSpan = document.getElementById('total-questions');
const scoreSpan = document.getElementById('score');

const finalScore = document.getElementById('final-score');
const maxScoreSpan = document.getElementById('max-score');
const resultMessage = document.getElementById('result-message');

const progressBar = document.getElementById('progress');

// QUESTIONS
const quizQuestions = [
    {
        question: 'What is the capital of Nigeria?',
        answers: [
            { text: 'Kano', correct: false },
            { text: 'Abia', correct: false },
            { text: 'Abuja', correct: true },
            { text: 'Lagos', correct: false }
        ]
    },
    {
        question: 'When did Nigeria gain Independence?',
        answers: [
            { text: '1960', correct: true },
            { text: '2005', correct: false },
            { text: '1974', correct: false },
            { text: '1959', correct: false }
        ]
    },
    {
        question: 'What is the largest ocean on Earth?',
        answers: [
            { text: 'Indian Ocean', correct: false },
            { text: 'Atlantic Ocean', correct: false },
            { text: 'Pacific Ocean', correct: true },
            { text: 'Arctic Ocean', correct: false }
        ]
    },
    {
        question: 'Who is the current president of Nigeria?',
        answers: [
            { text: 'Olusegun Obasanjo', correct: false },
            { text: 'Bola Ahmed Tinubu', correct: true },
            { text: 'Muhammadu Buhari', correct: false },
            { text: 'Christopher Danjuma', correct: false }
        ]
    },
    {
        question: 'Why is Nigeria corrupt?',
        answers: [
            { text: 'Good leadership', correct: false },
            { text: 'Absence of corruption', correct: false },
            { text: 'Stable infrastructure', correct: false },
            { text: 'Bad leadership and theft', correct: true }
        ]
    }
];

// VARIABLES
let currentQuestionIndex = 0;
let score = 0;
let answerDisabled = false;

// INIT
totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// EVENTS
startButton.addEventListener('click', startQuiz);
restartButton.addEventListener('click', restartQuiz);

// FUNCTIONS
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    scoreSpan.textContent = score;

    startScreen.classList.remove('active');
    resultScreen.classList.remove('active');
    quizScreen.classList.add('active');

    showQuestion();
}

function showQuestion() {
    answerDisabled = false;
    const currentQuestion = quizQuestions[currentQuestionIndex];

    currentQuestionSpan.textContent = currentQuestionIndex + 1;
    questionText.textContent = currentQuestion.question;

    const progressPercent =
        ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
    progressBar.style.width = progressPercent + '%';

    answersContainer.innerHTML = '';

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement('button');
        button.textContent = answer.text;
        button.classList.add('answer-btn');
        button.dataset.correct = answer.correct;
        button.addEventListener('click', selectAnswer);
        answersContainer.appendChild(button);
    });
}

function selectAnswer(event) {
    if (answerDisabled) return;
    answerDisabled = true;

    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct === 'true';

    Array.from(answersContainer.children).forEach(button => {
        button.classList.add(
            button.dataset.correct === 'true' ? 'correct' : 'incorrect'
        );
    });

    if (isCorrect) {
        score++;
        scoreSpan.textContent = score;
    }

    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < quizQuestions.length) {
            showQuestion();
        } else {
            showResults();
        }
    }, 1000);
}

function showResults() {
    quizScreen.classList.remove('active');
    resultScreen.classList.add('active');

    finalScore.textContent = score;

    const percentage = (score / quizQuestions.length) * 100;

    if (percentage === 100) {
        resultMessage.textContent = 'Perfect! You are a genius 🎉';
    } else if (percentage >= 80) {
        resultMessage.textContent = 'Great job! 👏';
    } else if (percentage >= 60) {
        resultMessage.textContent = 'Good effort 👍';
    } else {
        resultMessage.textContent = 'Keep practicing 💪';
    }
}

function restartQuiz() {
    startQuiz();
}

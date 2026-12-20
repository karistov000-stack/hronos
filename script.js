const questionNumber = document.getElementById("question-number");
const questionImage = document.getElementById("question-image");
const questionText = document.getElementById("question-text");
const answerButtons = document.getElementById("answer-buttons");
const explanation = document.getElementById("explanation");
const nextButton = document.getElementById("next-button");

let selectedQuestions = [];
let currentQuestion = 0;
let correctAnswers = 0;
let wrongAnswers = 0;
let answered = false;
let quizFinished = false;
let lastQuestionOrder = [];

function shuffleQuestions() {
    const shuffled = [...questions];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
}

function startQuiz() {
    let shuffled = shuffleQuestions();

    selectedQuestions = shuffled.slice(0, 15);

    let newOrder = selectedQuestions.map(question => questions.indexOf(question));

    while (
        lastQuestionOrder.length > 0 &&
        newOrder.join(",") === lastQuestionOrder.join(",")
    ) {
        shuffled = shuffleQuestions();
        selectedQuestions = shuffled.slice(0, 15);
        newOrder = selectedQuestions.map(question => questions.indexOf(question));
    }

    lastQuestionOrder = newOrder;

    currentQuestion = 0;
    correctAnswers = 0;
    wrongAnswers = 0;
    answered = false;
    quizFinished = false;

    nextButton.textContent = "Следующий вопрос";

    showQuestion();
}

function showQuestion() {
    answered = false;

    const question = selectedQuestions[currentQuestion];

    questionNumber.textContent =
        `Вопрос ${currentQuestion + 1} из ${selectedQuestions.length}`;

    questionText.textContent = question.question;

    answerButtons.innerHTML = "";
    explanation.textContent = "";

    questionImage.innerHTML = "";

    if (question.image) {
        const img = document.createElement("img");
        img.src = question.image;
        img.alt = "Историческое изображение";
        questionImage.appendChild(img);
    }

    question.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.textContent = answer;
        button.classList.add("answer-button");

        button.addEventListener("click", () => {
            checkAnswer(index);
        });

        answerButtons.appendChild(button);
    });

    nextButton.disabled = true;
}

function checkAnswer(selectedIndex) {
    if (answered) return;

    answered = true;

    const question = selectedQuestions[currentQuestion];
    const buttons = answerButtons.querySelectorAll("button");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === question.correct) {
            button.classList.add("correct");
        }

        if (index === selectedIndex && index !== question.correct) {
            button.classList.add("wrong");
        }
    });

    if (selectedIndex === question.correct) {
        correctAnswers++;
    } else {
        wrongAnswers++;
    }

    explanation.textContent = question.explanation;

    nextButton.disabled = false;
}

function nextQuestion() {
    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < selectedQuestions.length) {
        showQuestion();
    } else {
        finishQuiz();
    }
}

function finishQuiz() {
    quizFinished = true;

    questionNumber.textContent = "Викторина завершена!";
    questionImage.innerHTML = "";
    questionText.textContent =
        `Правильных ответов: ${correctAnswers} из ${selectedQuestions.length}`;

    answerButtons.innerHTML = "";

    explanation.textContent =
        `Ошибок: ${wrongAnswers}. Отличная работа!`;

    nextButton.textContent = "Пройти ещё раз";
    nextButton.disabled = false;
}

nextButton.addEventListener("click", () => {
    if (quizFinished) {
        startQuiz();
    } else {
        nextQuestion();
    }
});

startQuiz();
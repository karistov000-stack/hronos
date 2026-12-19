const questions = [
    {
        question: "Кто изображён на портрете?",
        image: "https://upload.wikimedia.org/wikipedia/commons/7/7c/Johann_Gottfried_Tannauer_%E2%80%94_Peter_I_%281716%29.jpg",
        answers: [
            "Пётр I",
            "Иван Грозный",
            "Александр I",
            "Николай II"
        ],
        correct: 0,
        explanation: "На портрете изображён Пётр I, первый российский император. Он провёл масштабные реформы государства и армии."
    },
    {
        question: "В каком году состоялась Куликовская битва?",
        image: "",
        answers: [
            "1240 год",
            "1380 год",
            "1480 год",
            "1612 год"
        ],
        correct: 1,
        explanation: "Куликовская битва произошла в 1380 году. Русским войском командовал князь Дмитрий Иванович Московский."
    },
    {
        question: "Кто стал первым русским царём?",
        image: "",
        answers: [
            "Пётр I",
            "Иван III",
            "Иван IV Грозный",
            "Михаил Романов"
        ],
        correct: 2,
        explanation: "Иван IV Грозный венчался на царство в 1547 году и стал первым русским царём."
    }
    ,
    {
        question: "Как назывался первый свод законов Древней Руси?",
        image: "",
        answers: ["Русская Правда", "Судебник", "Соборное уложение", "Повесть временных лет"],
        correct: 0,
        explanation: "Русская Правда — древнейший известный сборник правовых норм Древней Руси."
    },
    {
        question: "В каком году произошло Крещение Руси?",
        image: "",
        answers: ["862 год", "882 год", "988 год", "1015 год"],
        correct: 2,
        explanation: "Крещение Руси произошло при князе Владимире в 988 году."
    },
    {
        question: "Кто основал Санкт-Петербург?",
        image: "",
        answers: ["Екатерина II", "Пётр I", "Александр I", "Иван IV"],
        correct: 1,
        explanation: "Пётр I основал Санкт-Петербург в 1703 году."
    },
    {
    question: "Какое событие стало началом Отечественной войны 1812 года?",
    image: "",
    answers: [
        "Переход армии Наполеона через реку Неман",
        "Бородинское сражение",
        "Взятие Москвы",
        "Отступление армии Наполеона из России"
    ],
    correct: 0,
    explanation: "В июне 1812 года армия Наполеона перешла реку Неман и вторглась в Российскую империю."
},
    {
        question: "Кто командовал русской армией в Бородинском сражении?",
        image: "",
        answers: ["Александр Суворов", "Михаил Кутузов", "Пётр Багратион", "Михаил Барклай-де-Толли"],
        correct: 1,
        explanation: "Главнокомандующим русской армией в Бородинском сражении был Михаил Кутузов."
    },
    {
        question: "Как назывался первый русский печатный датированный учебник?",
        image: "",
        answers: [
            "Азбука Ивана Фёдорова",
            "Домострой",
            "Русская Правда",
            "Слово о полку Игореве"
        ],
        correct: 0,
        explanation: "Иван Фёдоров выпустил первую точно датированную печатную азбуку в 1574 году."
    },
    {
        question: "В каком году династия Романовых пришла к власти?",
        image: "",
        answers: [
            "1547 год",
            "1613 год",
            "1721 год",
            "1812 год"
        ],
        correct: 1,
        explanation: "В 1613 году Земский собор избрал царём Михаила Фёдоровича Романова."
    },
    {
        question: "Как назывался первый искусственный спутник Земли?",
        image: "",
        answers: [
            "Восток-1",
            "Луна-2",
            "Спутник-1",
            "Союз-1"
        ],
        correct: 2,
        explanation: "«Спутник-1» был запущен СССР 4 октября 1957 года."
    },
    {
        question: "Кто первым совершил полёт в космос?",
        image: "",
        answers: [
            "Алексей Леонов",
            "Юрий Гагарин",
            "Герман Титов",
            "Сергей Королёв"
        ],
        correct: 1,
        explanation: "Юрий Гагарин совершил первый полёт человека в космос 12 апреля 1961 года."
    },
    {
        question: "В каком году началась Великая Отечественная война?",
        image: "",
        answers: [
            "1939 год",
            "1941 год",
            "1943 год",
            "1945 год"
        ],
        correct: 1,
        explanation: "Великая Отечественная война началась 22 июня 1941 года."
    }
];

let currentQuestion = 0;
let correctAnswers = 0;
let wrongAnswers = 0;
let answered = false;

const questionNumber = document.getElementById("question-number");
const questionImage = document.getElementById("question-image");
const questionText = document.getElementById("question-text");
const answerButtons = document.getElementById("answer-buttons");
const explanation = document.getElementById("explanation");
const nextButton = document.getElementById("next-button");

function showQuestion() {
    answered = false;

    const q = questions[currentQuestion];

    questionNumber.textContent =
        `Вопрос ${currentQuestion + 1} из ${questions.length}`;

    questionText.textContent = q.question;

    questionImage.innerHTML = "";

    if (q.image) {
        const img = document.createElement("img");
        img.src = q.image;
        img.alt = "Историческое изображение";
        questionImage.appendChild(img);
    }

    answerButtons.innerHTML = "";
    explanation.textContent = "";
    nextButton.style.display = "none";

    q.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.textContent = answer;
        button.className = "answer-button";

        button.addEventListener("click", () => {
            checkAnswer(index, button);
        });

        answerButtons.appendChild(button);
    });
}

function checkAnswer(selected, selectedButton) {
    if (answered) return;

    answered = true;

    const q = questions[currentQuestion];
    const buttons = answerButtons.querySelectorAll("button");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === q.correct) {
            button.classList.add("correct");
        }
    });

    if (selected === q.correct) {
        correctAnswers++;
        explanation.textContent = "Правильно! " + q.explanation;
    } else {
        wrongAnswers++;
        selectedButton.classList.add("wrong");
        explanation.textContent =
            "Неправильно. Правильный ответ: " +
            q.answers[q.correct] +
            ". " +
            q.explanation;
    }

    nextButton.style.display = "block";
}

function showResults() {
    questionNumber.textContent = "Викторина завершена";

    questionImage.innerHTML = "";
    questionText.textContent = "Твои результаты";

    answerButtons.innerHTML = "";

    explanation.textContent =
        `Правильных ответов: ${correctAnswers}. ` +
        `Ошибок: ${wrongAnswers}. ` +
        `Всего вопросов: ${questions.length}.`;

    nextButton.textContent = "Пройти ещё раз";
    nextButton.style.display = "block";
}

nextButton.addEventListener("click", () => {
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion();
    } else
if (answered) {
        showResults();
        nextButton.onclick = restartQuiz;
    }
});

function restartQuiz() {
    currentQuestion = 0;
    correctAnswers = 0;
    wrongAnswers = 0;

    nextButton.textContent = "Следующий вопрос";
    nextButton.onclick = null;

    showQuestion();
}

showQuestion();
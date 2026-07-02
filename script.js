const questions = [
    {
        question: "1. What is the capital of India?",
        options: ["Mumbai", "New Delhi", "Kolkata", "Chennai"],
        answer: 1
    },
    {
        question: "2. Which is the largest ocean in the world?",
        options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
        answer: 2
    },
    {
        question: "3. Which part is known as the brain of the computer?",
        options: ["RAM", "CPU", "Monitor", "Hard Disk"],
        answer: 1
    },
    {
        question: "4. Which is the National Animal of India?",
        options: ["Lion", "Tiger", "Elephant", "Peacock"],
        answer: 1
    },
    {
        question: "5. The Sun rises in which direction?",
        options: ["North", "South", "East", "West"],
        answer: 2
    }
];

let currentQuestion = 0;
let score = 0;
let selectedOption = null;

const question = document.getElementById("question");
const options = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const submitBtn = document.getElementById("submitBtn");
const progressBar = document.getElementById("progress-bar");
const questionNumber = document.getElementById("question-number");

const quizBox = document.querySelector(".quiz-box");
const resultBox = document.getElementById("resultBox");
const scoreText = document.getElementById("score");

function loadQuestion() {

    selectedOption = null;

    question.innerText = questions[currentQuestion].question;

    questionNumber.innerText =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    options.innerHTML = "";

    questions[currentQuestion].options.forEach((option, index) => {

        const btn = document.createElement("button");

        btn.innerText = option;

        btn.classList.add("option");

        btn.onclick = function () {

            document.querySelectorAll(".option").forEach(btn => {
                btn.classList.remove("selected");
            });

            btn.classList.add("selected");

            selectedOption = index;
        };

        options.appendChild(btn);

    });

    progressBar.style.width =
        ((currentQuestion) / questions.length) * 100 + "%";

    if (currentQuestion === questions.length - 1) {
        nextBtn.style.display = "none";
        submitBtn.style.display = "inline-block";
    } else {
        nextBtn.style.display = "inline-block";
        submitBtn.style.display = "none";
    }

}

nextBtn.addEventListener("click", () => {

    if (selectedOption === null) {
        alert("Please select an option!");
        return;
    }

    if (selectedOption === questions[currentQuestion].answer) {
        score++;
    }

    currentQuestion++;

    loadQuestion();

});

submitBtn.addEventListener("click", () => {

    if (selectedOption === null) {
        alert("Please select an option!");
        return;
    }

    if (selectedOption === questions[currentQuestion].answer) {
        score++;
    }

    let confirmSubmit = confirm("Are you sure you want to submit the quiz?");

    if (confirmSubmit) {

        progressBar.style.width = "100%";

        quizBox.style.display = "none";

        resultBox.style.display = "block";

        scoreText.innerHTML =
            `You scored <b>${score}</b> out of <b>${questions.length}</b> 🎉`;

    }

});

loadQuestion();
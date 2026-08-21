// ========================================
// QUIZ VARIABLES
// ========================================

let words = [];

let currentQuestion = 0;

let score = 0;

const totalQuestions = 5;


// ========================================
// GET HTML ELEMENTS
// ========================================

const question =
    document.getElementById("question");

const options =
    document.getElementById("options");

const result =
    document.getElementById("result");

const nextButton =
    document.getElementById("nextButton");

const questionContainer =
    document.getElementById(
        "questionContainer"
    );

const scoreContainer =
    document.getElementById(
        "scoreContainer"
    );

const scoreText =
    document.getElementById("score");

const restartButton =
    document.getElementById(
        "restartButton"
    );


// ========================================
// LOAD WORDS
// ========================================

fetch("words.json")
    .then(response => response.json())
    .then(data => {

        words = data;

        startQuiz();

    })
    .catch(error => {

        console.error(
            "Error loading words:",
            error
        );

        question.innerText =
            "Unable to load quiz.";

    });


// ========================================
// START QUIZ
// ========================================

function startQuiz() {

    currentQuestion = 0;

    score = 0;

    questionContainer.style.display =
        "block";

    scoreContainer.style.display =
        "none";

    showQuestion();

}


// ========================================
// SHOW QUESTION
// ========================================

function showQuestion() {

    result.innerText = "";

    nextButton.disabled = true;

    const wordData =
        words[currentQuestion];


    question.innerText =
        `What does "${wordData.word}" mean?`;


    options.innerHTML = "";


    // ====================================
    // CREATE ANSWERS
    // ====================================

    let answers = [

        wordData.meaning,

        getRandomMeaning(wordData),

        getRandomMeaning(wordData),

        getRandomMeaning(wordData)

    ];


    // Remove duplicate answers

    answers =
        [...new Set(answers)];


    // Shuffle answers

    answers =
        answers.sort(
            () => Math.random() - 0.5
        );


    // ====================================
    // CREATE BUTTONS
    // ====================================

    answers.forEach(
        function(answer) {

            const button =
                document.createElement(
                    "button"
                );


            button.innerText =
                answer;


            button.classList.add(
                "quiz-option"
            );


            button.addEventListener(
                "click",
                function() {

                    checkAnswer(
                        answer,
                        wordData.meaning,
                        button
                    );

                }
            );


            options.appendChild(button);

        }
    );

}


// ========================================
// GET RANDOM WRONG ANSWER
// ========================================

function getRandomMeaning(
    currentWord
) {

    let randomWord;

    do {

        randomWord =
            words[
                Math.floor(
                    Math.random() *
                    words.length
                )
            ];

    }
    while (
        randomWord.word ===
        currentWord.word
    );


    return randomWord.meaning;

}


// ========================================
// CHECK ANSWER
// ========================================

function checkAnswer(
    selectedAnswer,
    correctAnswer,
    selectedButton
) {

    const allButtons =
        document.querySelectorAll(
            ".quiz-option"
        );


    // Disable all options

    allButtons.forEach(
        function(button) {

            button.disabled = true;

        }
    );


    // Check answer

    if (
        selectedAnswer ===
        correctAnswer
    ) {

        result.innerText =
            "✅ Correct!";

        score++;

    }
    else {

        result.innerText =
            "❌ Wrong!";

    }


    nextButton.disabled =
        false;

}


// ========================================
// NEXT QUESTION
// ========================================

nextButton.addEventListener(
    "click",
    function() {

        currentQuestion++;


        if (
            currentQuestion <
            totalQuestions
        ) {

            showQuestion();

        }
        else {

            showScore();

        }

    }
);


// ========================================
// SHOW FINAL SCORE
// ========================================

function showScore() {

    questionContainer.style.display =
        "none";

    scoreContainer.style.display =
        "block";


    scoreText.innerText =
        `Your Score: ${score} / ${totalQuestions}`;


    // Save best score
    const oldBest =
        Number(
            localStorage.getItem(
                "bestQuizScore"
            )
        ) || 0;


    if (score > oldBest) {

        localStorage.setItem(
            "bestQuizScore",
            score
        );

    }

}


// ========================================
// RESTART QUIZ
// ========================================

restartButton.addEventListener(
    "click",
    function() {

        startQuiz();

    }
);
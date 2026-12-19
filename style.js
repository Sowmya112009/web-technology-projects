
let score = 0;
let num1, num2, correctAnswer;
let timeLeft = 30;
let timerInterval;

function startGame() {

    score = 0;
    timeLeft = 30;

    clearInterval(timerInterval);

    document.getElementById("score").innerText =
        "Score: " + score;
        document.getElementById("answer").value = "";
        document.getElementById("question").innerText = "Get Ready!";

    document.getElementById("timer").innerText =
        "Time: " + timeLeft;

    generateQuestion();

    timerInterval = setInterval(function() {

        timeLeft--;

        document.getElementById("timer").innerText =
            "Time: " + timeLeft;

        if (timeLeft <= 0) {

            clearInterval(timerInterval);

            alert("Game Over! Your Score: " + score);

            document.getElementById("question").innerText =
                "Game Over!";

        }

    }, 1000)
}

function generateQuestion() {

    let maxNumber = Number(
        document.getElementById("levelSelect").value
    );

    num1 = Math.floor(Math.random() * maxNumber) + 1;

    num2 = Math.floor(Math.random() * maxNumber) + 1;

    let operations = ["+", "-", "*"];

    let operator = operations[
        Math.floor(Math.random() * operations.length)
    ];

    if (operator === "+") {
        correctAnswer = num1 + num2;
    }

    else if (operator === "-") {
        correctAnswer = num1 - num2;
    }

    else {
        correctAnswer = num1 * num2;
    }

    document.getElementById("question").innerText =
        num1 + " " + operator + " " + num2 + " = ?";
}


function checkAnswer() {

    if (timeLeft <= 0 || !timerInterval) {
        return;
    }

    let userAnswer = Number(
        document.getElementById("answer").value
    );

    if (document.getElementById("answer").value === "") {
        return;
    }

    if (userAnswer === correctAnswer) {
        score++;
        alert("Correct Answer!");
    } else {
        alert("Wrong Answer!");
    }

    document.getElementById("score").innerText =
        "Score: " + score;

    document.getElementById("answer").value = "";

    generateQuestion();
}


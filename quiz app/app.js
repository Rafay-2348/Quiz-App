var quizData = [
     {
        question: "What is your name ?",
       answers : ["Hassan","Rafay" , "Arham", "Muneeb"], 
        correct: 1
    },
    {
        question: "What is your age ?",
        answers: [24, 22, 21, 20],
        correct: 2
    },
    {
        question: "What is your nationality ?",
        answers: ["Pakistani", "Afghani", "Indian", "Bangladeshi"],
        correct: 0
    },
    {
        question: "What is the capital of France?",
        answers: ["Paris", "London", "Berlin", "Madrid"],
        correct: 0
    },
    {
        question: "Which planet is known as the Red Planet?",
        answers: ["Earth", "Mars", "Jupiter", "Saturn"],
        correct: 1
    },
    {
        question: "What is 2 + 2?",
        answers: ["3", "4", "5", "22"],
        correct: 1
    }
];

var currentQuestion = 0;
var score = 0;

function loadQuestion() {
    var q = quizData[currentQuestion];
    document.getElementById("question").innerHTML = q.question;

    var buttons = document.getElementsByClassName("answer-btn");
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].innerHTML = q.answers[i];
        buttons[i].disabled = false;
        buttons[i].style.backgroundColor = "#007bff";
    }

    document.getElementById("next-btn").style.display = "none";
}

function selectAnswer(index) {
    var q = quizData[currentQuestion];
    var buttons = document.getElementsByClassName("answer-btn");

    for (var i = 0; i < buttons.length; i++) {
        buttons[i].disabled = true;
        if (i == q.correct) {
            buttons[i].style.backgroundColor = "green";
        } else if (i == index) {
            buttons[i].style.backgroundColor = "red";
        }
    }

    if (index == q.correct) {
        score++;
    }

    document.getElementById("next-btn").style.display = "inline-block";
}

function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    var quizDiv = document.getElementById("quiz");
    quizDiv.innerHTML = "<h2>Your score: " + score + " out of " + quizData.length + "</h2>";
}
 
// Initialize quiz
loadQuestion();

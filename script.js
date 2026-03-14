/*
Question object {Question, Option, Answer}
Random Questions
Start Quiz - progress bar
Quiz Time / Question Time
Display Question
Display Option
User Option
Check Answer
Next Question
End
Show Answers
Restart
*/

// Questions object
const questions = [

    {
    question: "Which JavaScript feature allows functions to remember variables from their outer scope even after the outer function has finished executing?",
    options: ["Promises", "Closures", "Callbacks", "Hoisting"],
    answer: 1
    },

    {
    question: "Which data structure is typically used to implement recursion internally in programming languages?",
    options: ["Queue", "Stack", "Heap", "Tree"],
    answer: 1
    },

    {
    question: "Which financial ratio is commonly used to evaluate a company's profitability relative to its equity?",
    options: ["Current Ratio", "Debt Ratio", "Return on Equity", "Quick Ratio"],
    answer: 2
    },

    {
    question: "Which layer of the OSI model is responsible for reliable data transmission and error recovery?",
    options: ["Network Layer", "Transport Layer", "Session Layer", "Application Layer"],
    answer: 1
    },

    {
    question: "Which scientist proposed the uncertainty principle in quantum mechanics?",
    options: ["Albert Einstein", "Max Planck", "Werner Heisenberg", "Niels Bohr"],
    answer: 2
    },

    {
    question: "Which country controls the Panama Canal today after the 1999 treaty with the United States?",
    options: ["Colombia", "Panama", "Costa Rica", "Mexico"],
    answer: 1
    },

    {
    question: "Which algorithm technique divides a problem into smaller subproblems, solves them independently, and combines the results?",
    options: ["Greedy Method", "Divide and Conquer", "Dynamic Programming", "Backtracking"],
    answer: 1
    },

    {
    question: "Which economic indicator measures the total value of goods and services produced within a country's borders in a given period?",
    options: ["CPI", "GDP", "GNP", "PPP"],
    answer: 1
    },

    {
    question: "Which sport introduced the Decision Review System (DRS) to allow players to challenge umpire decisions using technology?",
    options: ["Football", "Cricket", "Tennis", "Rugby"],
    answer: 1
    },

    {
    question: "Which JavaScript method creates a new array with the results of calling a function on every element in the array?",
    options: ["forEach()", "filter()", "map()", "reduce()"],
    answer: 2
    }
    ];

// Random Questions
questions.sort(() => Math.random() - 0.5);

let currentQuestionIndex = 0;
let score = 0;

let quizTotalTime = 100;
let perQuestionTime = 10;

let quizTimer;
let questionTimer;

// Start Quiz
function startQuiz(){
    document.getElementById("start-btn").style.display = "none";
    document.getElementById("rules").style.display = "none";
    document.getElementById("end").style.display = "none";
    document.querySelector(".timer-box").style.display = "flex";
    document.getElementById("progress-bar").style.display = "block";
    document.getElementById("progress-text").style.display = "block";

    startQuizTimer();
    loadQuestion();
    document.querySelector(".timer-box").style.display = "flex";
    document.getElementById("progress-bar").style.display = "block"

    let progress = ((currentQuestionIndex) / questions.length) * 100;
    document.getElementById("progress").style.width = progress + "%";
}

// Quiz Timer
function startQuizTimer(){
    quizTimer = setInterval(() => {
        quizTotalTime--;
        document.getElementById("quizTimer").innerText = quizTotalTime;
            if(quizTotalTime <= 0){
                clearInterval(quizTimer);
                endQuiz();
            }
    },1000);
}

// Display question
function loadQuestion(){

    if(currentQuestionIndex >= questions.length){
        endQuiz();
        return;
    }

    // Progress bar
    let q = questions[currentQuestionIndex];
    
    let progress = ((currentQuestionIndex) / questions.length) * 100;
    document.getElementById("progress").style.width = progress + "%";
    
    document.getElementById("progress-text").innerText =
    `${currentQuestionIndex+1} / ${questions.length}`;
    
    document.getElementById("question").innerText = q.question;
    
    let optionsHTML = "";
    q.options.forEach((option,index) => {
    optionsHTML += `<button onclick="checkAnswer(${index})">${option}</button>`;
    });
    document.getElementById("options").innerHTML = optionsHTML;


    startQuestionTimer();

}

function startQuestionTimer(){
    let timeLeft = perQuestionTime;
    document.getElementById("questionTimer").innerText = timeLeft;
    clearInterval(questionTimer);

    questionTimer = setInterval(() => {
        timeLeft--;

        let timer = document.getElementById("questionTimer");
        if(timeLeft > 7){
            timer.style = "color: green;";
        }
        else if(timeLeft > 4){
            timer.style = "color: orange;";
        }
        else{
            timer.style = "color: red;";
        }
        
        document.getElementById("questionTimer").innerText = timeLeft;
        if(timeLeft <= 0){
            clearInterval(questionTimer);
            nextQuestion();
        }
    },1000);
}

function checkAnswer(selected){
    clearInterval(questionTimer);
    let correct = questions[currentQuestionIndex].answer;
    if(selected === correct){
        score++;
    }
    nextQuestion();
}

function nextQuestion(){
    currentQuestionIndex++;
    loadQuestion();
}

function endQuiz(){
    clearInterval(quizTimer);
    clearInterval(questionTimer);

    document.getElementById("progress-bar").style.width = "100%";
    document.getElementById("progress").style.width = "100%";   
    document.querySelector(".quiz-box").style.display = "none";
    document.getElementById("finish").style.display = "flex";
    document.getElementById("end").style.display = "flex";
    document.getElementById("result").style.display = "flex";

    if(score==10){
        message = "🌟 Genius!"
    }
    else if(score >= 7){
        message = "🥳 Excellent Score!"
    }
    else if(score >= 6){
        message = "👍🏻 Good Job!"
    }
    else{
        message = "😢 Try Again!"
    }

    document.getElementById("finish").innerHTML = message; 
    document.getElementById("score").innerText =
    "Your Score: " + score + " / " + questions.length;
}

document.getElementById("answers").addEventListener("click", showAnswers);
document.getElementById("restart-btn").addEventListener("click", startQuiz);

function handleButtonClick(action) {
    document.querySelector(".timer-box").style.display = "none";
    // document.getElementById("end").style.display = "none";
    document.getElementById("finish").style.display = "none";
    document.getElementById("result").style.display = "none";

    if (action === "answers") {
    showAnswers();
    } 
    else if (action === "restart") {
    restartQuiz();
    }
}

function showAnswers() {
    // document.getElementById("progress-bar").style.display = "none";
    // document.getElementById("progress-text").style.display = "none";
    document.getElementById("answers").style.display = "none";

    const panel = document.getElementById("answers-panel");

    // build HTML by looping over the questions object
    let html = "";

    questions.forEach((q, i) => {
    html += `<p>
        <strong>Q${i + 1}:</strong> ${q.question}<br>
        <span style="color:green">✓ ${q.options[q.answer]}</span>
    </p><hr>`;
    });

    panel.innerHTML = html;
    panel.style.display = "block";

    
}

function restartQuiz(){
    // Reset all state
    currentQuestionIndex = 0;
    score = 0;
    quizTotalTime = 100;
 
    // Hide end screen elements
    document.getElementById("answers").style.display = "block";
    document.getElementById("finish").style.display = "none";
    document.getElementById("result").style.display = "none";
    document.getElementById("answers-panel").style.display = "none";
 
    // Show quiz elements
    document.querySelector(".quiz-box").style.display = "";
 
    startQuiz();
}

const questions = [
    {
        question: "Which technology is mainly used to create the structure of a web page?",
        options: ["CSS", "HTML", "JavaScript", "Node.js"],
        answer: 1
    },

    {
        question: "Which HTTP method is generally used to update an existing resource?",
        options: ["GET", "POST", "PUT", "HEAD"],
        answer: 2
    },

    {
        question: "Which JavaScript method converts a JSON string into a JavaScript object?",
        options: [
            "JSON.parse()",
            "JSON.stringify()",
            "JSON.convert()",
            "JSON.object()"
        ],
        answer: 0
    },

    {
        question: "Which database is a NoSQL database?",
        options: [
            "MySQL",
            "PostgreSQL",
            "MongoDB",
            "Oracle"
        ],
        answer: 2
    },

    {
        question: "What is the main purpose of Node.js?",
        options: [
            "To style web pages",
            "To run JavaScript outside the browser",
            "To create HTML elements",
            "To manage CSS files"
        ],
        answer: 1
    },

    {
        question: "Which React hook is commonly used to manage state in a functional component?",
        options: [
            "useEffect()",
            "useState()",
            "useRoute()",
            "useData()"
        ],
        answer: 1
    },

    {
        question: "Which status code indicates that a resource was successfully created?",
        options: [
            "200",
            "201",
            "404",
            "500"
        ],
        answer: 1
    },

    {
        question: "What is the main purpose of middleware in Express.js?",
        options: [
            "To style components",
            "To process requests between the client and server",
            "To create database tables",
            "To compile HTML"
        ],
        answer: 1
    },

    {
        question: "Which CSS property is used to create a flexible layout system?",
        options: [
            "display: flex",
            "position: fixed",
            "float: none",
            "visibility: flex"
        ],
        answer: 0
    },

    {
        question: "What does REST API primarily use to communicate with web clients?",
        options: [
            "HTTP requests",
            "CSS selectors",
            "HTML comments",
            "JavaScript variables"
        ],
        answer: 0
    }
];


// Variables
let currentQuestion = 0;
let scoreValue = 0;
let timeLeft = 60;
let timerInterval;
let questionAnswered = false;


// Get HTML elements
const formPage = document.getElementById("formPage");
const quizPage = document.getElementById("quizPage");
const resultPage = document.getElementById("resultPage");

const studentForm = document.getElementById("studentForm");

const questionNumber = document.getElementById("questionNumber");
const questionText = document.getElementById("question");
const optionsDiv = document.getElementById("options");

const timer = document.getElementById("timer");
const nextBtn = document.getElementById("nextBtn");
const progressBar = document.getElementById("progressBar");


// Start quiz using FORM SUBMIT event
studentForm.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Get student information
    const name = document.getElementById("name").value;
    const roll = document.getElementById("rollNumber").value;
    const branch = document.getElementById("branch").value;
    const section = document.getElementById("section").value;

    // Store information for result page
    document.getElementById("resultName").textContent = name;
    document.getElementById("resultRoll").textContent = roll;
    document.getElementById("resultBranch").textContent = branch;
    document.getElementById("resultSection").textContent = section;

    // Hide form
    formPage.style.display = "none";

    // Show quiz
    quizPage.style.display = "block";

    // Display first question
    showQuestion();

});


// Display question
function showQuestion() {

    // Reset question state
    questionAnswered = false;

    // Reset timer
    clearInterval(timerInterval);
    timeLeft = 60;
    timer.textContent = timeLeft;

    // Update question number
    questionNumber.textContent =
        "Question " + (currentQuestion + 1) + " of " + questions.length;

    // Update progress bar
    let progress = ((currentQuestion + 1) / questions.length) * 100;
    progressBar.style.width = progress + "%";

    // Display question
    questionText.textContent =
        questions[currentQuestion].question;

    // Remove old options
    optionsDiv.innerHTML = "";

    // Create options
    questions[currentQuestion].options.forEach(function(option, index) {

        const optionDiv = document.createElement("div");

        optionDiv.classList.add("option");

        optionDiv.textContent =
            (index + 1) + ". " + option;

        // Mouse CLICK event
        optionDiv.addEventListener("click", function() {
            selectAnswer(index, optionDiv);
        });

        // Mouse OVER event
        optionDiv.addEventListener("mouseover", function() {
            if (!questionAnswered) {
                optionDiv.style.transform = "scale(1.02)";
            }
        });

        // Mouse OUT event
        optionDiv.addEventListener("mouseout", function() {
            optionDiv.style.transform = "scale(1)";
        });

        optionsDiv.appendChild(optionDiv);
    });

    // Start 60-second timer
    startTimer();
}


// Answer selection
function selectAnswer(selectedIndex, selectedOption) {

    // Prevent selecting another answer
    if (questionAnswered) {
        return;
    }

    questionAnswered = true;

    const correctIndex =
        questions[currentQuestion].answer;

    const allOptions =
        document.querySelectorAll(".option");

    // Correct answer
    if (selectedIndex === correctIndex) {

        selectedOption.classList.add("correct");

        scoreValue++;

    }

    // Wrong answer
    else {

        // Selected option becomes red
        selectedOption.classList.add("wrong");

        // Correct option becomes green
        allOptions[correctIndex].classList.add("correct");
    }

    // Stop timer
    clearInterval(timerInterval);
}


// Timer
function startTimer() {

    timerInterval = setInterval(function() {

        timeLeft--;

        timer.textContent = timeLeft;

        // When timer reaches zero
        if (timeLeft <= 0) {

            clearInterval(timerInterval);

            // Automatically submit question
            autoSubmitQuestion();
        }

    }, 1000);
}


// Auto submit when time ends
function autoSubmitQuestion() {

    if (questionAnswered) {
        return;
    }

    questionAnswered = true;

    const correctIndex =
        questions[currentQuestion].answer;

    const allOptions =
        document.querySelectorAll(".option");

    // Show correct answer
    allOptions[correctIndex].classList.add("correct");

    // Automatically move to next question
    setTimeout(function() {
        nextQuestion();
    }, 1000);
}


// Next button
nextBtn.addEventListener("click", function() {

    if (!questionAnswered) {

        // If user clicks Next without answering,
        // show correct answer
        const correctIndex =
            questions[currentQuestion].answer;

        const allOptions =
            document.querySelectorAll(".option");

        allOptions[correctIndex].classList.add("correct");

        questionAnswered = true;

        clearInterval(timerInterval);

        setTimeout(function() {
            nextQuestion();
        }, 500);

    } else {

        nextQuestion();

    }

});


// Move to next question
function nextQuestion() {

    clearInterval(timerInterval);

    currentQuestion++;

    // Check whether all questions are completed
    if (currentQuestion >= questions.length) {

        showResult();

    } else {

        showQuestion();

    }
}


// Keyboard event
document.addEventListener("keydown", function(event) {

    // Only work when quiz page is visible
    if (quizPage.style.display !== "block") {
        return;
    }

    // Don't allow keyboard selection after answering
    if (questionAnswered) {
        return;
    }

    // Keys 1, 2, 3 and 4 select options
    const key = event.key;

    if (key >= "1" && key <= "4") {

        const selectedIndex = Number(key) - 1;

        // Make sure option exists
        if (selectedIndex <
            questions[currentQuestion].options.length) {

            const allOptions =
                document.querySelectorAll(".option");

            selectAnswer(
                selectedIndex,
                allOptions[selectedIndex]
            );
        }
    }

    // Press N to go to next question
    if (key.toLowerCase() === "n") {
        nextBtn.click();
    }

});


// Result page
function showResult() {

    quizPage.style.display = "none";
    resultPage.style.display = "block";

    const percentage =
        (scoreValue / questions.length) * 100;

    document.getElementById("score").textContent =
        scoreValue + " / " + questions.length;

    document.getElementById("percentage").textContent =
        "Percentage: " + percentage + "%";

    let performance;

    if (percentage >= 80) {
        performance = "Excellent Performance!";
    }
    else if (percentage >= 60) {
        performance = "Good Performance!";
    }
    else if (percentage >= 40) {
        performance = "Keep Practicing!";
    }
    else {
        performance = "You Need More Practice!";
    }

    document.getElementById("performance").textContent =
        performance;
}

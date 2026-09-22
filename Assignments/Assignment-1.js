
document.getElementById("studentForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;

    // Hide form page
    document.getElementById("formPage").style.display = "none";

    // Show quiz page
    document.getElementById("quizPage").style.display = "block";

    // Display student's name
    document.getElementById("welcome").innerText =
        "Welcome " + name + "! Answer the following questions.";
});

function submitQuiz() {

    let score = 0;

    let answers = {
        q1: "a",
        q2: "b",
        q3: "c",
        q4: "b",
        q5: "a"
    };

    for (let question in answers) {

        let selected = document.querySelector(
            'input[name="' + question + '"]:checked'
        );

        if (selected && selected.value === answers[question]) {
            score++;
        }
    }

    document.getElementById("result").innerText =
        "Your Score: " + score + " / 5";
}

/*-Create an HTML form with a three-question quiz
-Each question should have four multiple-choice answers to choose from.
-When the user submits the quiz, add a message underneath each question letting them know if they got it right/wrong (give them the correct answer).*/

const form = document.getElementById("form-control");
const resetBtn = document.getElementById("reset");
const answers = {
    q1: "Paris",
    q2: "JavaScript",
    q3: "Pacific Ocean"
};

form.addEventListener("submit", (event) => {
    event.preventDefault();

    for (let key in answers) {
        const inputElement = document.querySelector(`input[name="${key}"]:checked`);
        if (inputElement) {
            const questionDiv = inputElement.closest("#question");
            const result = questionDiv.querySelector("#result");
            // Update result here
            //console.log(inputElement);
            if (inputElement.value === answers[key]) {
                result.textContent = `✔️ Correct!! The correct answer is ${answers[key]}`;
                result.style.color = "green";
            } else {
                result.textContent = `❌ Wrong 😢 The correct answer is ${answers[key]}`;
                result.style.color = "red";
            }
        }
    }
});


const questions = [
    {
        text: "Who invented the World Wide Web?",
        answers: [
            "Tim Berners-Lee",
            "Bill Gates",
            "Linus Torvalds",
            "Ada Lovelace"
        ],
        correct: 0  // index of the correct answer in the answers array
    },
    {
        text: "What does HTML stand for?",
        answers: [
            "HyperText Markup Language",
            "HighText Machine Language",
            "HyperTool Multi Language",
            "HomeText Markup Language"
        ],
        correct: 0
    },
    {
        text: "Which language is mainly used to style web pages?",
        answers: [
            "JavaScript",
            "CSS",
            "Python",
            "SQL"
        ],
        correct: 1
    },
    {
        text: "Which company created JavaScript?",
        answers: [
            "Microsoft",
            "Google",
            "Netscape",
            "Apple"
        ],
        correct: 2
    }
];

let currentIndex = 0;
let score = 0;
const passing = 2;



const gameTitle = document.getElementById("game-title");
const scoreDisplay = document.getElementById("score");
const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question-text");
const questionCard = document.getElementById("question-card");
const answerList = document.getElementById("answer-list");
const nextButton = document.getElementById("next-btn");
const endScreen = document.getElementById("end-screen");

const answerBtnsCollection = document.getElementsByClassName("answer-btn")
const answerBtnsNodeList = document.querySelectorAll(".answer-btn");


const btnsArray = [...answerBtnsNodeList];

console.log(answerBtnsCollection);
console.log(answerBtnsNodeList)


// getElementsByClassName returns an ___HTMLCollection____.
// querySelectorAll returns a ___Node List_____.
// To use .map() on either, convert with ___Either spread operator or Array.from() built in_____.


gameTitle.textContent = "⚡ Quick Fire Trivia";

console.log("First question:", questionText.textContent);
questionNumber.textContent = questionNumber.textContent.toUpperCase();

const firstBtn = answerBtnsNodeList[0]
const firstLi = firstBtn.parentElement

console.log("The first button:", firstBtn)
console.log("Its parent <li>:", firstLi)
console.log("The <ul> that holds all buttons:", firstLi.parentElement)


function loadQuestion(index, arr, answersBtnArray) {
    const matchingIndexObject = arr[index];
    currentIndex = index;

    questionNumber.textContent = `Question ${index + 1} of ${arr.length}`;
    questionText.textContent = matchingIndexObject.text;

    for (let i = 0; i < answersBtnArray.length; i++) {
        answersBtnArray[i].textContent = matchingIndexObject.answers[i];
        answersBtnArray[i].classList = "";

        answersBtnArray[i].classList.add("answer-btn");
    }

    nextButton.classList.add("hidden");

    questionCard.classList.remove("answered")
}

loadQuestion(currentIndex, questions, btnsArray);


answerList.addEventListener("click", (e) => {
    if (event.target.tagName !== "BUTTON") return

    const clickedButton = event.target;
    const indexOfClickedBtn = btnsArray.indexOf(clickedButton);
    const correctAnswer = questions[currentIndex].correct;

    if (indexOfClickedBtn === correctAnswer) {
        clickedButton.classList.add("correct");
        score++;
        scoreDisplay.textContent = score;
    } else {
        clickedButton.classList.add("wrong");
        btnsArray[questions[currentIndex].correct].classList.add("correct");

        btnsArray.forEach((button) => {
            button.classList.add("disabled");
        })
    }

    questionCard.classList.add("answered");
    nextButton.classList.remove("hidden");
})

// Why does clicking a button inside #answer-list trigger this listener?
// Answer: Because of event bubbling. The click starts on the button, then bubbles up to #answer-list.

// What is the difference between event.target and event.currentTarget here?
// event.target  → the actual element that was clicked, like the button
// event.currentTarget → the element that has the event listener, #answer-list



nextButton.addEventListener("click", () => {
    currentIndex++;

    if (currentIndex < questions.length) {
        loadQuestion(currentIndex, questions, btnsArray);
    } else {
        showEndScreen();
    }
})

function showEndScreen() {
    questionCard.classList.add("hidden");
    endScreen.classList.remove("hidden");

    const h2 = document.createElement("h2");
    h2.textContent = `You Scored ${score} out of ${questions.length}`;

    const p = document.createElement("p");

    if (score === questions.length) {
        p.textContent = "Well Done you Got the Perfect Pcore";
    } else if (score >= passing) {
        p.textContent = "Nice!, You Passed";
    } else {
        p.textContent = "You Filed, Try Again";
    }

    const button = document.createElement("button");
    button.id = "restart-btn";
    button.textContent = "Play Again";

    endScreen.append(h2, p, button);
}


endScreen.addEventListener("click", (e) => {
    if(e.target.id !== "restart-btn") return

    score = 0;
    currentIndex = 0;
    scoreDisplay.textContent = 0;

    endScreen.innerHTML = "";
    questionCard.classList.remove("hidden");
    endScreen.classList.add("hidden");

    loadQuestion(currentIndex, questions, btnsArray);
})
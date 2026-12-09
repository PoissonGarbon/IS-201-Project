const categories = {
    "Pop culture": [
        { question: "In the Harry Potter series, what is the name of Harry's owl?", options: ["Hedwig", "Crookshanks", "Errol", "Fawkes"], answer: 0 },
        { question: "Which animated film features the song 'Let It Go'?", options: ["Moana", "Frozen", "Tangled", "Encanto"], answer: 1 },
        { question: "What is the fictional African nation in Black Panther?", options: ["Genovia", "Zamunda", "Wakanda", "Latveria"], answer: 2 }
    ],
    "History": [
        { question: "Which ancient civilization built Machu Picchu?", options: ["Maya", "Inca", "Aztec", "Olmec"], answer: 1 },
        { question: "The Magna Carta was sealed in which year?", options: ["1066", "1215", "1492", "1776"], answer: 1 },
        { question: "Who was the first person to walk on the Moon?", options: ["Buzz Aldrin", "Yuri Gagarin", "Neil Armstrong", "John Glenn"], answer: 2 }
    ],
    "Geography": [
        { question: "What is the capital city of Japan?", options: ["Kyoto", "Osaka", "Tokyo", "Sapporo"], answer: 2 },
        { question: "Which river flows through Egypt and into the Mediterranean Sea?", options: ["Amazon", "Danube", "Nile", "Ganges"], answer: 2 },
        { question: "Which country is home to the ancient city of Petra?", options: ["Jordan", "Lebanon", "Egypt", "Turkey"], answer: 0 }
    ],
    "Science": [
        { question: "Which planet is known for its prominent ring system?", options: ["Mars", "Saturn", "Venus", "Mercury"], answer: 1 },
        { question: "What is the chemical symbol for gold?", options: ["Ag", "Gd", "Au", "Go"], answer: 2 },
        { question: "Which part of a plant cell captures light for photosynthesis?", options: ["Nucleus", "Chloroplast", "Ribosome", "Cell wall"], answer: 1 }
    ],
    "Bible": [
        { question: "In the Bible, which sea is parted in the story of the Exodus?", options: ["Dead Sea", "Red Sea", "Sea of Galilee", "Mediterranean Sea"], answer: 1 },
        { question: "According to the Gospels, in which town was Jesus born?", options: ["Nazareth", "Bethlehem", "Jerusalem", "Capernaum"], answer: 1 },
        { question: "Which book comes first in the Old Testament?", options: ["Exodus", "Psalms", "Genesis", "Leviticus"], answer: 2 }
    ],
    "World religions": [
        { question: "What is the name of the Muslim month of fasting?", options: ["Muharram", "Ramadan", "Shawwal", "Dhu al-Hijjah"], answer: 1 },
        { question: "In Buddhism, what term describes release from the cycle of rebirth?", options: ["Dharma", "Karma", "Nirvana", "Mantra"], answer: 2 },
        { question: "What is the weekly day of rest in Judaism called?", options: ["Diwali", "Shabbat", "Vesak", "Hajj"], answer: 1 }
    ],
    "Music": [
        { question: "Which instrument has 88 keys on a standard modern version?", options: ["Piano", "Harp", "Accordion", "Organ"], answer: 0 },
        { question: "Which band released the album Abbey Road?", options: ["The Rolling Stones", "The Beatles", "The Who", "The Kinks"], answer: 1 },
        { question: "How many musicians are in a traditional string quartet?", options: ["Three", "Four", "Five", "Six"], answer: 1 }
    ]
};

const explanations = {
    "Pop culture": ["Hedwig is Harry's snowy owl and loyal companion.", "Elsa sings 'Let It Go' in Disney's Frozen.", "Wakanda is the fictional setting of Black Panther."],
    "History": ["Machu Picchu was built by the Inca in the Andes.", "King John sealed the Magna Carta in 1215.", "Neil Armstrong stepped onto the Moon in 1969."],
    "Geography": ["Tokyo is Japan's capital and largest metropolitan area.", "The Nile flows north through Egypt to the Mediterranean.", "Petra is an ancient city in modern-day Jordan."],
    "Science": ["Saturn's rings are made mostly of ice and rocky material.", "Gold's chemical symbol is Au, from the Latin aurum.", "Chloroplasts contain chlorophyll and carry out photosynthesis."],
    "Bible": ["In the Exodus account, Moses leads the Israelites across the Red Sea.", "The Gospel accounts name Bethlehem as Jesus' birthplace.", "Genesis is the first book in the Old Testament."],
    "World religions": ["Ramadan is the month when Muslims fast from dawn to sunset.", "Nirvana describes liberation from suffering and the cycle of rebirth.", "Shabbat is the Jewish day of rest, observed from Friday evening to Saturday evening."],
    "Music": ["A standard modern piano has 88 keys.", "The Beatles released Abbey Road in 1969.", "A string quartet is made up of four players." ]
};

const allQuestions = Object.entries(categories).flatMap(([category, questions]) =>
    questions.map((item, index) => ({ ...item, category, explanation: explanations[category][index] }))
);

const questionCount = document.querySelector("#question-count");
const categoryLabel = document.querySelector("#category-label");
const progressTrack = document.querySelector("#progress-track");
const progressFill = document.querySelector("#progress-fill");
const questionText = document.querySelector("#question-text");
const answerOptions = document.querySelector("#answer-options");
const answerFeedback = document.querySelector("#answer-feedback");
const nextButton = document.querySelector("#next-button");
const quizPanel = document.querySelector("#quiz-panel");
const resultsPanel = document.querySelector("#results-panel");
const scores = {};
let questions = [];
let questionIndex = 0;

function shuffled(items) {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index -= 1) {
        const swapIndex = Math.floor(Math.random() * (index + 1));
        [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
    }
    return copy;
}

function startQuiz() {
    Object.keys(scores).forEach((category) => delete scores[category]);
    Object.keys(categories).forEach((category) => { scores[category] = 0; });
    questions = shuffled(allQuestions);
    questionIndex = 0;
    resultsPanel.hidden = true;
    quizPanel.hidden = false;
    showQuestion();
}

function showQuestion() {
    const current = questions[questionIndex];
    questionCount.textContent = `Question ${questionIndex + 1} of ${questions.length}`;
    categoryLabel.textContent = current.category;
    questionText.textContent = current.question;
    progressTrack.setAttribute("aria-valuenow", String(questionIndex));
    progressFill.style.width = `${(questionIndex / questions.length) * 100}%`;
    answerFeedback.textContent = "";
    nextButton.hidden = true;
    answerOptions.replaceChildren();

    current.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.className = "answer-button";
        button.type = "button";
        button.textContent = option;
        button.addEventListener("click", () => chooseAnswer(index));
        answerOptions.append(button);
    });
    if (questionIndex > 0) questionText.focus();
}

function chooseAnswer(selectedIndex) {
    const current = questions[questionIndex];
    const buttons = [...answerOptions.querySelectorAll("button")];
    const isCorrect = selectedIndex === current.answer;
    if (isCorrect) scores[current.category] += 1;

    buttons.forEach((button, index) => {
        button.disabled = true;
        if (index === current.answer) button.classList.add("is-correct");
        if (index === selectedIndex && !isCorrect) button.classList.add("is-incorrect");
    });

    answerFeedback.textContent = `${isCorrect ? "Correct!" : "Not quite."} ${current.explanation}`;
    nextButton.textContent = questionIndex === questions.length - 1 ? "See my results →" : "Next question →";
    nextButton.hidden = false;
    nextButton.focus();
}

function showResults() {
    quizPanel.hidden = true;
    resultsPanel.hidden = false;
    const highScore = Math.max(...Object.values(scores));
    const specialties = Object.keys(scores).filter((category) => scores[category] === highScore);
    const specialtyText = specialties.join(" & ");
    document.querySelector("#result-title").textContent = specialties.length === 1
        ? `Your trivia specialty is ${specialtyText}!`
        : `You have a tie: ${specialtyText}!`;
    document.querySelector("#result-copy").textContent = highScore === 3
        ? "A perfect category score! You really know your stuff. Here's how the rest of your quiz went."
        : `You got ${highScore} out of 3 in ${specialties.length === 1 ? "your top category" : "each of your top categories"}. Here's the full scorecard.`;

    const scoreList = document.querySelector("#score-list");
    scoreList.replaceChildren();
    Object.entries(scores)
        .sort((first, second) => second[1] - first[1] || first[0].localeCompare(second[0]))
        .forEach(([category, score]) => {
            const row = document.createElement("div");
            row.className = `score-row${scores[category] === highScore ? " is-specialty" : ""}`;
            const name = document.createElement("span");
            name.textContent = category;
            const bar = document.createElement("div");
            bar.className = "score-bar";
            bar.setAttribute("aria-label", `${score} out of 3`);
            const fill = document.createElement("span");
            fill.style.width = `${(score / 3) * 100}%`;
            bar.append(fill);
            const value = document.createElement("span");
            value.textContent = `${score}/3`;
            row.append(name, bar, value);
            scoreList.append(row);
        });
    document.querySelector("#restart-button").focus();
}

nextButton.addEventListener("click", () => {
    questionIndex += 1;
    if (questionIndex === questions.length) showResults();
    else showQuestion();
});

document.querySelector("#restart-button").addEventListener("click", startQuiz);
startQuiz();

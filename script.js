const readings = {
  space: {
    title: "Antariksh",
    text: "Prithvi soorya se teesra grah hai. Soorya ek taara hai jo humein roshni aur garmi deta hai. Prithvi ko soorya ka ek chakkar poora karne mein lagbhag 365 din lagte hain.",
  },
  animals: {
    title: "Janwar",
    text: "Madhumakkhiyan phoolon se nectar ikattha karti hain. Woh parag ko ek phool se doosre phool tak le jaati hain. Isse kai paudhon ko beej banane mein madad milti hai.",
  },
  science: {
    title: "Science",
    text: "Paani teen roop mein milta hai: barf, liquid paani aur bhaap. Garmi dene par barf pighalti hai aur liquid paani bhaap ban sakta hai.",
  },
};

const questionBanks = {
  space: [
    {
      question: "Prithvi soorya se kaunsa grah hai?",
      answers: ["Pehla", "Doosra", "Teesra"],
      correct: "Teesra",
    },
    {
      question: "Soorya humein kya deta hai?",
      answers: ["Roshni aur garmi", "Barish aur hawa", "Paani aur mitti"],
      correct: "Roshni aur garmi",
    },
    {
      question: "Prithvi ko soorya ka ek chakkar lagane mein lagbhag kitne din lagte hain?",
      answers: ["30 din", "180 din", "365 din"],
      correct: "365 din",
    },
  ],
  animals: [
    {
      question: "Madhumakkhi phoolon se kya ikattha karti hai?",
      answers: ["Nectar", "Mitti", "Patte"],
      correct: "Nectar",
    },
    {
      question: "Parag le jaane se paudhe ko kis cheez mein madad milti hai?",
      answers: ["Beej banane mein", "Patte giraane mein", "Paani peene mein"],
      correct: "Beej banane mein",
    },
    {
      question: "Madhumakkhi parag kahan le jaati hai?",
      answers: ["Doosre phool tak", "Nadi tak", "Gufa tak"],
      correct: "Doosre phool tak",
    },
  ],
  science: [
    {
      question: "Paani ke kitne roop reading mein bataye gaye hain?",
      answers: ["Do", "Teen", "Chaar"],
      correct: "Teen",
    },
    {
      question: "Barf pighal kar kya banti hai?",
      answers: ["Liquid paani", "Mitti", "Hawa"],
      correct: "Liquid paani",
    },
    {
      question: "Paani ko garmi dene par woh kya ban sakta hai?",
      answers: ["Bhaap", "Barf", "Pathar"],
      correct: "Bhaap",
    },
  ],
};

const topicSelect = document.querySelector("#topic-select");
const readingTitle = document.querySelector("#reading-title");
const readingText = document.querySelector("#reading-text");
const questionText = document.querySelector("#question");
const answersBox = document.querySelector("#answers");
const feedback = document.querySelector("#feedback");
const scoreText = document.querySelector("#score");
const nextButton = document.querySelector("#next-button");

let questions = questionBanks[topicSelect.value];
let currentQuestion = 0;
let score = 0;
let answered = false;

function showQuestion() {
  const item = questions[currentQuestion];

  answered = false;
  feedback.textContent = "";
  nextButton.hidden = true;
  questionText.textContent = item.question;
  answersBox.innerHTML = "";

  item.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer;

    button.addEventListener("click", () => {
      if (answered) return;
      answered = true;

      if (answer === item.correct) {
        score++;
        scoreText.textContent = score;
        feedback.textContent = "Sahi jawab! 🎉";
      } else {
        feedback.textContent = `Galat. Sahi jawab: ${item.correct}`;
      }

      nextButton.hidden = false;
    });

    answersBox.append(button);
  });
}

function showReadingAndQuiz() {
  const topic = topicSelect.value;
  const reading = readings[topic];

  readingTitle.textContent = reading.title;
  readingText.textContent = reading.text;

  questions = questionBanks[topic];
  currentQuestion = 0;
  score = 0;
  scoreText.textContent = score;
  showQuestion();
}

nextButton.addEventListener("click", () => {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    questionText.textContent = `Quiz poora! Tumhara score: ${score}/${questions.length}`;
    answersBox.innerHTML = "";
    feedback.textContent = "Shabash! Naya topic chun kar phir khelo.";
    nextButton.hidden = true;
  }
});

topicSelect.addEventListener("change", showReadingAndQuiz);

const memoryGrid = document.querySelector("#memory-grid");
const memoryStatus = document.querySelector("#memory-status");
const restartMemory = document.querySelector("#restart-memory");

let firstCard = null;
let locked = false;
let matchedPairs = 0;

function startMemoryGame() {
  const emojis = ["🚀", "🌙", "⭐", "🪐"];
  const cards = [...emojis, ...emojis].sort(() => Math.random() - 0.5);

  firstCard = null;
  locked = false;
  matchedPairs = 0;
  memoryStatus.textContent = "Pairs dhoondhna shuru karo!";
  memoryGrid.innerHTML = "";

  cards.forEach((emoji) => {
    const button = document.createElement("button");
    button.className = "memory-card";
    button.textContent = "❔";
    button.dataset.emoji = emoji;

    button.addEventListener("click", () => {
      if (locked || button.disabled || button === firstCard) return;

      button.textContent = emoji;

      if (!firstCard) {
        firstCard = button;
        return;
      }

      if (firstCard.dataset.emoji === emoji) {
        firstCard.disabled = true;
        button.disabled = true;
        firstCard = null;
        matchedPairs++;

        if (matchedPairs === 4) {
          memoryStatus.textContent = "Shabash! Saare pairs mil gaye! 🎉";
        }
      } else {
        locked = true;
        const previousCard = firstCard;
        firstCard = null;

        setTimeout(() => {
          previousCard.textContent = "❔";
          button.textContent = "❔";
          locked = false;
        }, 800);
      }
    });

    memoryGrid.append(button);
  });
}

restartMemory.addEventListener("click", startMemoryGame);

showReadingAndQuiz();
startMemoryGame();
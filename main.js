// ======================================================
// BYTE QUIZ
// HTML + CSS + JAVASCRIPT CHALLENGE
// ======================================================


// ================= QUESTIONS =================

const QUESTIONS = [

  // ---------- EASY ----------

  {
    q: "Which HTML element is used to create a hyperlink?",

    choices: [
      "<link>",
      "<a>",
      "<href>",
      "<url>"
    ],

    answer: 1,

    difficulty: "easy",

    xp: 50,

    hint:
      "Think about the HTML element used when you click a link.",

    type: "normal"
  },


  {
    q: "Which CSS property changes the text color?",

    choices: [
      "font-color",
      "text-color",
      "color",
      "foreground"
    ],

    answer: 2,

    difficulty: "easy",

    xp: 50,

    hint:
      "The property has the same name as what you want to change.",

    type: "normal"
  },


  {
    q: "Which JavaScript method displays a message in the console?",

    choices: [
      "console.log()",
      "print()",
      "display()",
      "message()"
    ],

    answer: 0,

    difficulty: "easy",

    xp: 50,

    hint:
      "It starts with the word console.",

    type: "normal"
  },


  // ---------- MEDIUM ----------

  {
    q:
      "Which CSS layout system is designed for arranging items in rows and columns?",

    choices: [
      "Float",
      "Grid",
      "Position",
      "Inline"
    ],

    answer: 1,

    difficulty: "medium",

    xp: 100,

    hint:
      "It is literally called CSS ____.",

    type: "normal"
  },


  {
    q:
      "Which JavaScript method creates a new array by transforming every element?",

    choices: [
      "filter()",
      "forEach()",
      "map()",
      "find()"
    ],

    answer: 2,

    difficulty: "medium",

    xp: 100,

    hint:
      "The method name is related to creating a new transformed list.",

    type: "normal"
  },


  {
    q:
      "What does the HTML alt attribute provide for an image?",

    choices: [
      "A link to the image",
      "Alternative text",
      "A CSS class",
      "The image size"
    ],

    answer: 1,

    difficulty: "medium",

    xp: 100,

    hint:
      "It helps describe an image when it cannot be seen.",

    type: "normal"
  },


// ---------- HARD ----------

{
  q:
    "What happens when you click a button inside a <div>?",

  choices: [
    "The click can also reach the parent element",
    "The button disappears",
    "The page automatically reloads",
    "Nothing happens"
  ],

  answer: 0,

  difficulty: "hard",

  xp: 150,

  hint:
    "Think about what happens to an event after it happens on an element.",

  type: "normal"
},


{
  q:
    "Which JavaScript keyword is commonly used to wait for a Promise to finish?",

  choices: [
    "wait",
    "async",
    "await",
    "pause"
  ],

  answer: 2,

  difficulty: "hard",

  xp: 150,

  hint:
    "It is usually used together with the async keyword.",

  type: "normal"
},
  // ---------- BUG HUNTER ----------

  {
    q:
      "Find the bug in this JavaScript code:",

    choices: [
      "Nothing is wrong",
      "The = should be ===",
      "let cannot be used here",
      "console.log() is invalid"
    ],

    answer: 1,

    difficulty: "hard",

    xp: 200,

    hint:
      "One operator assigns a value while another compares values.",

    type: "bug",

    code:
`let score = 10;

if (score = 10) {
    console.log("Perfect!");
}`
  },


  {
    q:
      "Find the bug in this JavaScript code:",

    choices: [
      "The array is invalid",
      "The function name is wrong",
      "The index starts at 0, so the last item is index 2",
      "push() cannot be used"
    ],

    answer: 2,

    difficulty: "hard",

    xp: 200,

    hint:
      "Remember how JavaScript array indexes work.",

    type: "bug",

    code:
`const colors = ["red", "blue", "green"];

console.log(colors[3]);`
  }

];


// ================= SETTINGS =================

const TIME_PER_QUESTION = 20;

const STARTING_LIVES = 3;

const HINT_COST = 20;

const STREAK_BONUS = 50;


// ================= GAME STATE =================

let state = {

  order: [],

  currentIndex: 0,

  xp: 0,

  lives: STARTING_LIVES,

  streak: 0,

  bestStreak: 0,

  correct: 0,

  hintsUsed: 0,

  timer: null,

  timeLeft: TIME_PER_QUESTION,

  answered: false,

  hintUsedThisQuestion: false

};


// ================= LEADERBOARD =================

let leaderboard = [];


// ======================================================
// SHUFFLE QUESTIONS
// ======================================================

function shuffledIndices(n) {

  const arr =
    Array.from(
      { length: n },
      (_, i) => i
    );


  for (
    let i = arr.length - 1;
    i > 0;
    i--
  ) {

    const j =
      Math.floor(
        Math.random() * (i + 1)
      );


    [
      arr[i],
      arr[j]
    ] =
    [
      arr[j],
      arr[i]
    ];

  }


  return arr;

}


// ======================================================
// SHOW SCREEN
// ======================================================

function showScreen(id) {

  const screens = [

    "screen-start",

    "screen-quiz",

    "screen-results",

    "screen-leaderboard"

  ];


  screens.forEach(screen => {

    document
      .getElementById(screen)
      .classList.toggle(
        "hidden",
        screen !== id
      );

  });

}


// ======================================================
// START QUIZ
// ======================================================

function startQuiz() {

  state = {

    order:
      shuffledIndices(
        QUESTIONS.length
      ),

    currentIndex: 0,

    xp: 0,

    lives: STARTING_LIVES,

    streak: 0,

    bestStreak: 0,

    correct: 0,

    hintsUsed: 0,

    timer: null,

    timeLeft:
      TIME_PER_QUESTION,

    answered: false,

    hintUsedThisQuestion: false

  };


  showScreen(
    "screen-quiz"
  );


  updateStats();


  loadQuestion();

}


// ======================================================
// LOAD QUESTION
// ======================================================

function loadQuestion() {

  clearInterval(
    state.timer
  );


  state.answered = false;

  state.timeLeft =
    TIME_PER_QUESTION;

  state.hintUsedThisQuestion =
    false;


  const qIndex =
    state.order[
      state.currentIndex
    ];


  const question =
    QUESTIONS[qIndex];


  // Counter

  document.getElementById(
    "question-counter"
  ).textContent =

    `Question ${
      state.currentIndex + 1
    } / ${QUESTIONS.length}`;


  // Progress

  document.getElementById(
    "progress-bar"
  ).style.width =

    `${
      (state.currentIndex /
      QUESTIONS.length) * 100
    }%`;


  // Question

  document.getElementById(
    "question-text"
  ).textContent =
    question.q;


  // Difficulty

  const badge =
    document.getElementById(
      "difficulty-badge"
    );


  badge.textContent =
    question.difficulty
      .charAt(0)
      .toUpperCase() +
    question.difficulty.slice(1);


  badge.className =
    "difficulty-badge diff-" +
    question.difficulty;


  // Bug Hunter

  const bugBadge =
    document.getElementById(
      "bug-badge"
    );


  const codeBlock =
    document.getElementById(
      "code-block"
    );


  if (question.type === "bug") {

    bugBadge.classList.remove(
      "hidden"
    );


    codeBlock.textContent =
      question.code;


    codeBlock.classList.remove(
      "hidden"
    );

  }

  else {

    bugBadge.classList.add(
      "hidden"
    );


    codeBlock.classList.add(
      "hidden"
    );

  }


  // Choices

  const choices =
    document.getElementById(
      "choices"
    );


  choices.innerHTML = "";


  const letters = [
    "A",
    "B",
    "C",
    "D"
  ];


  question.choices.forEach(
    (choice, index) => {

      const button =
        document.createElement(
          "button"
        );


      button.className =
        "choice-btn";


      button.innerHTML =

        `<span class="badge-letter">
          ${letters[index]}
        </span>

        <span>
          ${choice}
        </span>`;


      button.onclick =
        () =>
          selectAnswer(
            index,
            qIndex
          );


      choices.appendChild(
        button
      );

    }
  );


  // Hint button

  const hintButton =
    document.getElementById(
      "hint-button"
    );


  hintButton.disabled =
    state.xp < HINT_COST;


  document.getElementById(
    "hint-text"
  ).classList.add(
    "hidden"
  );


  // Timer

  updateTimer();


  state.timer =
    setInterval(() => {

      state.timeLeft--;

      updateTimer();


      if (
        state.timeLeft <= 0
      ) {

        selectAnswer(
          -1,
          qIndex
        );

      }

    }, 1000);

}


// ======================================================
// TIMER
// ======================================================

function updateTimer() {

  const timer =
    document.getElementById(
      "timer"
    );


  timer.textContent =
    `${state.timeLeft}s`;


  timer.classList.toggle(
    "low",
    state.timeLeft <= 5
  );

}


// ======================================================
// SELECT ANSWER
// ======================================================

function selectAnswer(
  selectedIndex,
  qIndex
) {

  if (
    state.answered
  ) {

    return;

  }


  state.answered = true;


  clearInterval(
    state.timer
  );


  const question =
    QUESTIONS[qIndex];


  const buttons =
    document.querySelectorAll(
      "#choices .choice-btn"
    );


  buttons.forEach(
    (button, index) => {

      button.disabled =
        true;


      if (
        index ===
        question.answer
      ) {

        button.classList.add(
          "correct"
        );

      }


      if (
        index ===
        selectedIndex &&
        selectedIndex !==
        question.answer
      ) {

        button.classList.add(
          "wrong"
        );

      }

    }
  );


  // ================= CORRECT =================

  if (
    selectedIndex ===
    question.answer
  ) {

    state.correct++;


    state.streak++;


    if (
      state.streak >
      state.bestStreak
    ) {

      state.bestStreak =
        state.streak;

    }


    // Base XP

    state.xp +=
      question.xp;


    // Streak bonus

    if (
      state.streak >= 3
    ) {

      state.xp +=
        STREAK_BONUS;

    }

  }


  // ================= WRONG =================

  else {

    state.lives--;

    state.streak = 0;

  }


  updateStats();


  // Game over

  if (
    state.lives <= 0
  ) {

    setTimeout(() => {

      finishQuiz();

    }, 900);

    return;

  }


  // Next question

  setTimeout(() => {

    state.currentIndex++;


    if (
      state.currentIndex >=
      QUESTIONS.length
    ) {

      finishQuiz();

    }

    else {

      loadQuestion();

    }

  }, 900);

}


// ======================================================
// UPDATE STATS
// ======================================================

function updateStats() {

  document.getElementById(
    "xp-value"
  ).textContent =
    state.xp;


  document.getElementById(
    "streak-value"
  ).textContent =
    state.streak;


  let hearts = "";


  for (
    let i = 0;
    i < STARTING_LIVES;
    i++
  ) {

    hearts +=
      i < state.lives
        ? "❤️"
        : "🖤";

  }


  document.getElementById(
    "lives-value"
  ).textContent =
    hearts;


  document.getElementById(
    "hint-button"
  ).disabled =
    state.xp < HINT_COST ||
    state.hintUsedThisQuestion;

}


// ======================================================
// USE HINT
// ======================================================

function useHint() {

  if (
    state.xp < HINT_COST ||
    state.hintUsedThisQuestion
  ) {

    return;

  }


  const qIndex =
    state.order[
      state.currentIndex
    ];


  const question =
    QUESTIONS[qIndex];


  state.xp -=
    HINT_COST;


  state.hintsUsed++;


  state.hintUsedThisQuestion =
    true;


  const hintText =
    document.getElementById(
      "hint-text"
    );


  hintText.textContent =
    "💡 Hint: " +
    question.hint;


  hintText.classList.remove(
    "hidden"
  );


  document.getElementById(
    "hint-button"
  ).disabled =
    true;


  updateStats();

}


// ======================================================
// FINISH QUIZ
// ======================================================

function finishQuiz() {

  clearInterval(
    state.timer
  );


  document.getElementById(
    "progress-bar"
  ).style.width =
    "100%";


  document.getElementById(
    "final-xp"
  ).textContent =
    state.xp;


  document.getElementById(
    "final-correct"
  ).textContent =

    `${state.correct}/${QUESTIONS.length}`;


  document.getElementById(
    "final-streak"
  ).textContent =
    state.bestStreak;


  document.getElementById(
    "final-hints"
  ).textContent =
    state.hintsUsed;


  calculateBadge();


  showScreen(
    "screen-results"
  );

}


// ======================================================
// BADGES / PLAYER LEVEL
// ======================================================

function calculateBadge() {

  const badge =
    document.getElementById(
      "result-badge"
    );


  const level =
    document.getElementById(
      "player-level"
    );


  const message =
    document.getElementById(
      "result-message"
    );


  if (
    state.xp >= 1200
  ) {

    badge.textContent =
      "👑";

    level.textContent =
      "Web Master";

    message.textContent =
      "Amazing! You have mastered the challenge.";

  }

  else if (
    state.xp >= 850
  ) {

    badge.textContent =
      "⚡";

    level.textContent =
      "JavaScript Ninja";

    message.textContent =
      "Excellent work! Your coding skills are getting strong.";

  }

  else if (
    state.xp >= 550
  ) {

    badge.textContent =
      "🔥";

    level.textContent =
      "Front-End Fighter";

    message.textContent =
      "Great job! Keep practicing and you will level up.";

  }

  else if (
    state.xp >= 300
  ) {

    badge.textContent =
      "💻";

    level.textContent =
      "Code Explorer";

    message.textContent =
      "Nice work! You are building your web development skills.";

  }

  else {

    badge.textContent =
      "🌱";

    level.textContent =
      "Beginner";

    message.textContent =
      "Keep learning! Every developer starts somewhere.";

  }

}


// ======================================================
// SAVE SCORE
// ======================================================

function saveScore() {

  const input =
    document.getElementById(
      "player-name"
    );


  const name =
    input.value.trim() ||
    "Anonymous";


  leaderboard.push({

    name: name,

    xp: state.xp,

    correct: state.correct,

    date: new Date()

  });


  // Highest XP first

  leaderboard.sort(
    (a, b) =>
      b.xp - a.xp
  );


  // Keep top 10

  leaderboard =
    leaderboard.slice(
      0,
      10
    );


  showLeaderboard();

}


// ======================================================
// SHOW LEADERBOARD
// ======================================================

function showLeaderboard() {

  const list =
    document.getElementById(
      "leaderboard-list"
    );


  list.innerHTML = "";


  if (
    leaderboard.length === 0
  ) {

    list.innerHTML =

      `<div class="leaderboard-empty">
        🏆 No scores yet.<br>
        Complete the challenge to enter the leaderboard!
      </div>`;

  }


  else {

    leaderboard.forEach(
      (entry, index) => {

        const div =
          document.createElement(
            "div"
          );


        div.className =
          "leaderboard-item" +

          (
            index === 0
              ? " top"
              : ""
          );


        div.innerHTML =

          `<span>
            <span class="rank">
              #${index + 1}
            </span>
            ${entry.name}
          </span>

          <span>
            ⚡ ${entry.xp} XP
          </span>`;


        list.appendChild(
          div
        );

      }
    );

  }


  showScreen(
    "screen-leaderboard"
  );

}


// ======================================================
// GO HOME
// ======================================================

function goHome() {

  clearInterval(
    state.timer
  );


  showScreen(
    "screen-start"
  );

}
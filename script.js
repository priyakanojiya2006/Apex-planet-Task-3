let questions = [
  { q: "React is a JavaScript library", a: true },
  { q: "HTML is used for styling", a: false },
  { q: "CSS stands for Cascading Style Sheets", a: true },
  { q: "JavaScript can run only in browser", a: false },
  { q: "DOM stands for Document Object Model", a: true },
  { q: "Python is a frontend language", a: false },
  { q: "API stands for Application Programming Interface", a: true },
  { q: "React uses components", a: true }
];

let index = 0;
let score = 0;

function showQuestion() {
  document.getElementById("question").innerText =
    questions[index].q;

 
  document.getElementById("score").innerText =
    "Score: " + score;
}

function answer(userAns) {
  if (userAns === questions[index].a) {
    score++;
  }

  index++;

  if (index < questions.length) {
    showQuestion();
  } else {
    document.getElementById("question").innerText =
      "Quiz Finished 🎉";

    document.getElementById("score").innerText =
      "Final Score: " + score + " / " + questions.length;
  }
}

showQuestion();

function getJoke() {
  fetch("https://official-joke-api.appspot.com/random_joke")
    .then(res => res.json())
    .then(data => {
      document.getElementById("joke").innerText =
        data.setup + " - " + data.punchline;
    });
}


document.addEventListener("DOMContentLoaded", () => {

const quizData = {
  general: {
    easy: [
      {q:"Capital of India?", o:["Delhi","Mumbai"], a:0},
      {q:"Sun rises from?", o:["East","West"], a:0},
      {q:"HTML is?", o:["Markup","Language"], a:0},
      {q:"5 + 2 = ?", o:["7","8"], a:0},
      {q:"Sky color?", o:["Blue","Green"], a:0},
      {q:"1 byte = ?", o:["8 bits","16 bits"], a:0}
    ],
    medium: [
      {q:"Largest planet?", o:["Earth","Jupiter"], a:1},
      {q:"CSS is used for?", o:["Styling","Logic"], a:0},
      {q:"Prime number?", o:["9","11"], a:1},
      {q:"RAM is?", o:["Volatile","Permanent"], a:0},
      {q:"Binary of 5?", o:["101","110"], a:0},
      {q:"HTTP stands for?", o:["HyperText","HighText"], a:0}
    ],
    hard: [
      {q:"OSI layers?", o:["5","7"], a:1},
      {q:"Binary search complexity?", o:["O(n)","O(log n)"], a:1},
      {q:"JS type?", o:["Compiled","Interpreted"], a:1},
      {q:"1024 KB equals?", o:["1MB","1GB"], a:0},
      {q:"SQL is?", o:["Query Language","Programming"], a:0},
      {q:"Stack follows?", o:["FIFO","LIFO"], a:1}
    ]
  },

  math: {
    easy: [
      {q:"2 + 3 = ?", o:["4","5"], a:1},
      {q:"5 × 6 = ?", o:["30","25"], a:0},
      {q:"10 − 7 = ?", o:["3","2"], a:0},
      {q:"Square of 4?", o:["16","8"], a:0},
      {q:"Half of 20?", o:["10","5"], a:0},
      {q:"3² = ?", o:["9","6"], a:0}
    ],
    medium: [
      {q:"√144 = ?", o:["12","14"], a:0},
      {q:"15% of 200?", o:["30","20"], a:0},
      {q:"LCM of 2 & 3?", o:["6","12"], a:0},
      {q:"25 ÷ 5 = ?", o:["5","10"], a:0},
      {q:"7 × 8 = ?", o:["56","54"], a:0},
      {q:"Cube of 3?", o:["27","9"], a:0}
    ],
    hard: [
      {q:"Derivative of x²?", o:["2x","x"], a:0},
      {q:"π ≈ ?", o:["3.14","2.14"], a:0},
      {q:"log₁₀100?", o:["2","1"], a:0},
      {q:"Area of circle?", o:["πr²","2πr"], a:0},
      {q:"√625 = ?", o:["25","15"], a:0},
      {q:"10² + 5²?", o:["125","150"], a:0}
    ]
  }
};

let questions = [];
let index = 0;
let score = 0;
let timer;
let timeLeft = 10;
let timeSpent = [];

document.getElementById("startBtn").onclick = startQuiz;
document.getElementById("nextBtn").onclick = nextQuestion;

/* ---------------- START QUIZ ---------------- */
function startQuiz() {
  const category = document.getElementById("category").value;
  const difficulty = document.getElementById("difficulty").value;

  questions = quizData[category][difficulty];
  index = 0;
  score = 0;
  timeSpent = [];

  document.getElementById("startScreen").classList.add("hidden");
  document.getElementById("quizScreen").classList.remove("hidden");

  loadQuestion();
}

/* ---------------- LOAD QUESTION ---------------- */
function loadQuestion() {
  resetTimer();

  document.getElementById("question").innerText = questions[index].q;
  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  questions[index].o.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.innerText = opt;
    btn.onclick = () => selectAnswer(i);
    optionsDiv.appendChild(btn);
  });

  document.querySelector("#progressBar span").style.width =
    (index / questions.length) * 100 + "%";
}

/* ---------------- SELECT ANSWER ---------------- */
function selectAnswer(choice) {
  clearInterval(timer);
  timeSpent.push(10 - timeLeft);

  if (choice === questions[index].a) score++;
  nextQuestion();
}

/* ---------------- NEXT QUESTION ---------------- */
function nextQuestion() {
  index++;
  if (index < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

/* ---------------- TIMER ---------------- */
function resetTimer() {
  clearInterval(timer);
  timeLeft = 10;
  document.getElementById("timeValue").innerText = timeLeft;

  timer = setInterval(() => {
    timeLeft--;
    document.getElementById("timeValue").innerText = timeLeft;

    if (timeLeft === 0) {
      timeSpent.push(10);
      nextQuestion();
    }
  }, 1000);
}

/* ---------------- RESULT ---------------- */
function showResult() {
  document.getElementById("quizScreen").classList.add("hidden");
  document.getElementById("resultScreen").classList.remove("hidden");

  document.getElementById("scoreText").innerText =
    `Score: ${score} / ${questions.length}`;

  drawTimeChart();
  setTimeout(animateAccuracyChart, 200);
}

/* ---------------- TIME BAR CHART ---------------- */
function drawTimeChart() {
  const canvas = document.getElementById("timeChart");
  const ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const padding = 30;
  const chartHeight = canvas.height - padding * 2;
  const barWidth = 25;
  const gap = 15;
  const maxTime = 10; // seconds per question

  // Draw baseline
  ctx.beginPath();
  ctx.moveTo(padding, canvas.height - padding);
  ctx.lineTo(canvas.width - padding, canvas.height - padding);
  ctx.strokeStyle = "#333";
  ctx.stroke();

  timeSpent.forEach((time, i) => {
    const barHeight = (time / maxTime) * chartHeight;

    const x = padding + i * (barWidth + gap);
    const y = canvas.height - padding - barHeight;

    ctx.fillStyle = "#3498db";
    ctx.fillRect(x, y, barWidth, barHeight);
  });
}

/* ---------------- ANIMATED PIE CHART ---------------- */
function animateAccuracyChart() {
  const canvas = document.getElementById("accuracyChart");
  const ctx = canvas.getContext("2d");

  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  const r = 80;

  const correctPercent = Math.round((score / questions.length) * 100);
  const wrongPercent = 100 - correctPercent;

  const finalAngle = (correctPercent / 100) * 2 * Math.PI;
  let currentAngle = 0;

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Red background (wrong)
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, 0, 2 * Math.PI);
    ctx.fillStyle = "#e74c3c";
    ctx.fill();

    // Green animated part (correct)
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, -Math.PI / 2, currentAngle - Math.PI / 2);
    ctx.fillStyle = "#2ecc71";
    ctx.fill();

    if (currentAngle < finalAngle) {
      currentAngle += 0.04;
      requestAnimationFrame(animate);
    } else {
      // Percentage text
      ctx.fillStyle = "#000";
      ctx.font = "bold 16px Arial";
      ctx.textAlign = "center";
      ctx.fillText(`Correct: ${correctPercent}%`, cx, cy - 5);
      ctx.font = "14px Arial";
      ctx.fillText(`Wrong: ${wrongPercent}%`, cx, cy + 18);
    }
  }

  animate();
}


});

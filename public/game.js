let score = 0;
let timeLeft = 30;
let timer;
let playerName = '';

function startGame() {
  playerName = document.getElementById('player-name').value.trim();
  if (!playerName) { alert('กรุณาใส่ชื่อก่อนนะครับ!'); return; }

  score = 0;
  timeLeft = 30;
  document.getElementById('start-screen').classList.add('hidden');
  document.getElementById('game-screen').classList.remove('hidden');
  document.getElementById('score').textContent = 0;

  nextQuestion();
  timer = setInterval(() => {
    timeLeft--;
    document.getElementById('timer').textContent = timeLeft;
    if (timeLeft <= 0) endGame();
  }, 1000);
}
function nextQuestion() {
  const ops = ['+', '-', '*'];
  const op = ops[Math.floor(Math.random() * ops.length)];
  let a = Math.floor(Math.random() * 20) + 1;
  let b = Math.floor(Math.random() * 20) + 1;
  if (op === '-' && b > a) [a, b] = [b, a];

  let answer;
  if (op === '+') answer = a + b;
  else if (op === '-') answer = a - b;
  else answer = a * b;

  document.getElementById('question').textContent = `${a} ${op} ${b} = ?`;

  const choices = [answer];
  while (choices.length < 4) {
    const wrong = answer + (Math.floor(Math.random() * 10) - 5);
    if (!choices.includes(wrong) && wrong !== answer) choices.push(wrong);
  }
  choices.sort(() => Math.random() - 0.5);

  const answersDiv = document.getElementById('answers');
  answersDiv.innerHTML = '';
  choices.forEach(c => {
    const btn = document.createElement('button');
    btn.textContent = c;
    btn.onclick = () => checkAnswer(c, answer);
    answersDiv.appendChild(btn);
  });
}

function checkAnswer(selected, correct) {
  if (selected === correct) {
    score++;
    document.getElementById('score').textContent = score;
  }
  nextQuestion();
}
async function endGame() {
  clearInterval(timer);
  document.getElementById('game-screen').classList.add('hidden');
  document.getElementById('end-screen').classList.remove('hidden');
  document.getElementById('final-score').textContent = score;

  await fetch('/.netlify/functions/saveScore', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ player_name: playerName, score, time_seconds: 30 })
  });

  const res = await fetch('/.netlify/functions/getLeaderboard');
  const data = await res.json();
  const lb = document.getElementById('leaderboard');
  lb.innerHTML = data.map((item, i) =>
    `<div class="lb-item"><span>${i+1}. ${item.player_name}</span><span>${item.score} คะแนน</span></div>`
  ).join('');
}
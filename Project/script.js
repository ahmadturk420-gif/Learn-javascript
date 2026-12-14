let secretNumber = Math.floor(Math.random() * 100) + 1;
let guesses = [];
let gameOver = false;

function onNumberSelect() {
  const input = document.getElementById("guessInput");
  const hint = document.getElementById("hintText");
  const box = document.getElementById("circleBox");

  if (gameOver) return;

  if (input.value === "") {
    hint.innerText = "Pick a number from 1 to 100";
    box.className = "w-[370px] h-[370px] sm:w-[420px] sm:h-[420px] rounded-full bg-slate-900/85 border-4 border-purple-400 shadow-2xl shadow-purple-600/30 flex flex-col items-center justify-center text-center p-7 transition-all duration-500";
  } else {
    hint.innerText = "Selected: " + input.value;
    box.className = "w-[370px] h-[370px] sm:w-[420px] sm:h-[420px] rounded-full bg-indigo-950/90 border-4 border-amber-400 shadow-2xl shadow-amber-500/25 flex flex-col items-center justify-center text-center p-7 transition-all duration-500";
  }
}

function checkGuess() {
  const input = document.getElementById("guessInput");
  const btn = document.getElementById("submitBtn");

  if (gameOver) {
    resetGame();
    return;
  }

  const guess = Number(input.value);

  if (input.value === "" || guess < 1 || guess > 100) {
    setState("Enter 1 to 100!", "fail");
    return;
  }

  for (let i = 0; i < guesses.length; i++) {
    if (guesses[i] === guess) {
      setState("Already tried " + guess + "!", "fail");
      return;
    }
    if (i > 20) break;
  }

  guesses.push(guess);

  if (guess === secretNumber) {
    gameOver = true;
    btn.innerText = "Play Again";
    setState("Nice! Won in " + guesses.length + " tries!", "win");
  } else if (guess < secretNumber) {
    setState("Too low!", "fail");
  } else {
    setState("Too high!", "fail");
  }
}

function setState(msg, type) {
  const result = document.getElementById("resultText");
  const box = document.getElementById("circleBox");

  result.innerText = msg;

  if (type === "win") {
    result.className = "mt-4 text-sm font-bold text-emerald-300 transition-all duration-300";
    box.className = "w-[370px] h-[370px] sm:w-[420px] sm:h-[420px] rounded-full bg-emerald-950/90 border-4 border-emerald-400 shadow-2xl shadow-emerald-500/40 win-box flex flex-col items-center justify-center text-center p-7 transition-all duration-500";
  } else {
    result.className = "mt-4 text-sm font-bold text-rose-400 transition-all duration-300";
    box.className = "w-[370px] h-[370px] sm:w-[420px] sm:h-[420px] rounded-full bg-rose-950/85 border-4 border-rose-500 shadow-2xl shadow-rose-600/30 shake-box flex flex-col items-center justify-center text-center p-7 transition-all duration-500";
  }
}

function resetGame() {
  secretNumber = Math.floor(Math.random() * 100) + 1;
  guesses = [];
  gameOver = false;

  document.getElementById("guessInput").value = "";
  document.getElementById("hintText").innerText = "Pick a number from 1 to 100";
  document.getElementById("resultText").innerText = "Waiting for your guess...";
  document.getElementById("submitBtn").innerText = "Submit Guess";
  document.getElementById("circleBox").className = "w-[370px] h-[370px] sm:w-[420px] sm:h-[420px] rounded-full bg-slate-900/85 border-4 border-purple-400 shadow-2xl shadow-purple-600/30 flex flex-col items-center justify-center text-center p-7 transition-all duration-500";
}
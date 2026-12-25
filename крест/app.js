const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const status = document.getElementById("status");
const boardEl = document.getElementById("board");
const cells = [];
let board = [], turn = "X", over = false;

for (let i = 0; i < 9; i++) {
  const b = document.createElement("button");
  b.className = "cell";
  b.setAttribute("aria-label", "Клетка " + (i + 1));
  b.onclick = () => play(i);
  boardEl.append(b);
  cells.push(b);
}

function play(i) {
  if (over || board[i]) return;
  board[i] = turn;
  cells[i].textContent = turn;

  const w = wins.find(w => board[w[0]] && board[w[0]] === board[w[1]] && board[w[0]] === board[w[2]]);
  if (w) {
    over = true;
    status.textContent = "Победил " + turn;
    return;
  }
  if (board.every(x => x)) {
    over = true;
    status.textContent = "Ничья";
    return;
  }
  turn = turn === "X" ? "O" : "X";
  status.textContent = "Ход: " + turn;
}

function resetGame() {
  board = Array(9).fill("");
  turn = "X";
  over = false;
  cells.forEach(c => c.textContent = "");
  status.textContent = "Ход: X";
}

resetGame();

function applyTheme() {
  const dark = localStorage.getItem("theme") === "dark";
  document.body.classList.toggle("dark", dark);
  document.querySelector(".theme").textContent = dark ? "Светлая тема" : "Тёмная тема";
}

function toggleTheme() {
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "light" : "dark");
  applyTheme();
}

applyTheme();
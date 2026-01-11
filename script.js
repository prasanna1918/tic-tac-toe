const cells = document.querySelectorAll("td");
const resetButton = document.getElementById("reset-button");

let board = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

const PLAYER = "X";
const COMPUTER = "O";

const winPatterns = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
];

// Player move
cells.forEach((cell, index) => {
  cell.addEventListener("click", () => {
    if (!gameActive || board[index] !== "") return;

    makeMove(index, PLAYER);

    if (checkGameOver(PLAYER)) return;

    setTimeout(computerMove, 500);
  });
});

function makeMove(index, player) {
  board[index] = player;
  cells[index].innerText = player;
}

function computerMove() {
  let emptyCells = board
    .map((val, i) => val === "" ? i : null)
    .filter(i => i !== null);

  if (emptyCells.length === 0) return;

  let move = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  makeMove(move, COMPUTER);

  checkGameOver(COMPUTER);
}

function checkGameOver(player) {
  if (checkWinner(player)) {
    alert(player === PLAYER ? "You Win!" : "Computer Wins!");
    gameActive = false;
    return true;
  }

  if (board.every(cell => cell !== "")) {
    alert("Draw!");
    gameActive = false;
    return true;
  }
  return false;
}

function checkWinner(player) {
  return winPatterns.some(pattern =>
    pattern.every(index => board[index] === player)
  );
}

resetButton.addEventListener("click", () => {
  board = ["", "", "", "", "", "", "", "", ""];
  cells.forEach(cell => cell.innerText = "");
  gameActive = true;
});

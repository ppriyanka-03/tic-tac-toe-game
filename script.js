const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
const resultScreen = document.getElementById('result-screen');
const resultMessage = document.getElementById('result-message');
const newGameBtn = document.getElementById('new-game');
const gameContainer = document.getElementById('game');

let currentPlayer = 'X';
let board = ['', '', '', '', '', '', '', '', ''];
let running = true;

const winPatterns = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

function initializeGame() {
  cells.forEach(cell => cell.addEventListener('click', cellClicked));
  newGameBtn.addEventListener('click', restartGame);
  statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

function cellClicked() {
  const index = this.getAttribute('data-index');
  if (board[index] !== '' || !running) return;

  updateCell(this, index);
  checkWinner();
}

function updateCell(cell, index) {
  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
}

function changePlayer() {
  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

function checkWinner() {
  let winner = null;

  for (const pattern of winPatterns) {
    const [a, b, c] = pattern;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      winner = board[a];
      break;
    }
  }

  if (winner) {
    showResult(`🎉 Player ${winner} Wins!`);
    running = false;
  } else if (!board.includes('')) {
    showResult("It's a Draw!");
    running = false;
  } else {
    changePlayer();
  }
}

function showResult(message) {
  resultMessage.textContent = message;
  gameContainer.style.display = 'none';
  resultScreen.style.display = 'flex';
}

function restartGame() {
  currentPlayer = 'X';
  board = ['', '', '', '', '', '', '', '', ''];
  running = true;
  statusText.textContent = `Player ${currentPlayer}'s Turn`;
  cells.forEach(cell => cell.textContent = '');
  resultScreen.style.display = 'none';
  gameContainer.style.display = 'block';
}

initializeGame();

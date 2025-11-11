/*-------------------------------- Constants --------------------------------*/
const winningCombos = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
  // and so on
];

/*---------------------------- Variables (state) ----------------------------*/
//1) Define the required variables used to track the state of the game.

let winner;
let tie;
let board;
let turn;

/*------------------------ Cached Element References ------------------------*/
//2) Store cached element references.

const squareEls = document.querySelectorAll(`.sqr`);
const messageEl = document.querySelector(`#message`);
const resetBtnEl = document.querySelector(`#reset`)

/*-------------------------------- Functions --------------------------------*/
//3) Upon loading, the game state should be initialized, and a function should
//   be called to render this game state.

function init() {
  console.log("Let us Play");
  board = ["", "", "", "", "", "", "", "", ""];
  turn = "X";
  winner = false;
  tie = false;
  render();
}
init();

function render() {
  updateBoard();
  updateMessage();
}
function updateBoard() {
  board.forEach((el, index) => {
    squareEls[index].innerText = board[index];
  });
}
function updateMessage() {
  if (winner === false && tie === false) {
    messageEl.innerText = `${turn}'s turn`;
  } else if (winner === false && tie === true) {
    messageEl.innerText = "Its a tie!";
  } else {
    messageEl.innerText = `${turn} Won`;
  }
}
function handleClick(event) {
  const squareIndex = event.target.id;
  if (board[squareIndex] === "X" || board[squareIndex] === "O") return;
  if (winner === true) return;
  placePiece(squareIndex);
  checkForWinner()
  checkForTie()
  switchPlayerTurn()
  render()
}

function placePiece(index) {
  board[index] = turn;
}
function checkForWinner() {
  if (board[0] !== "" && board[1] === board[0] && board[0] === board[2]) {
    winner = true;
  }
  if (board[3] !== "" && board[4] === board[3] && board[3] === board[5]) {
    winner = true;
  }
  if (board[6] !== "" && board[7] === board[6] && board[6] === board[8]) {
    winner = true;
  }
  if (board[0] !== "" && board[3] === board[0] && board[0] === board[6]) {
    winner = true;
  }
  if (board[1] !== "" && board[4] === board[1] && board[1] === board[7]) {
    winner = true;
  }
  if (board[2] !== "" && board[5] === board[2] && board[2] === board[8]) {
    winner = true;
  }
  if (board[0] !== "" && board[4] === board[0] && board[0] === board[8]) {
    winner = true;
  }
  if (board[2] !== "" && board[4] === board[2] && board[2] === board[6]) {
    winner = true;
  }
}

function checkForTie() {
  if (winner) return;
  if (board.includes("")) {
    tie = false;
  } else {
    tie = true;
  }
}
function switchPlayerTurn() {
    if (winner) return
    if (turn === 'X') {
        turn = 'O'
     } else {
        turn = 'X'
     }
}

/*----------------------------- Event Listeners -----------------------------*/
squareEls.forEach((el, index) => {
  el.addEventListener("click", handleClick);
});
resetBtnEl.addEventListener('click', init)
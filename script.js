//your JS code here. If required.
const submitBtn=document.getElementById("submit");
const player1Input=document.getElementById("player-1");
const player2Input=document.getElementById("player-2");
const setup=document.getElementById("setup");
const gameBoard=document.getElementById("game-board");
const message = document.querySelector(".message");
const cells = document.querySelectorAll(".cell");

let player1 = "";
let player2 = "";
let currentPlayer = "";
let currentSymbol = "x";
let gameActive = true;

submitBtn.addEventListener("click", () => {
  player1 = player1Input.value.trim();
  player2 = player2Input.value.trim();

  if (player1 === "" || player2 === "") {
    alert("Please enter both player names!");
    return;
  }

  currentPlayer = player1;
  setup.style.display = "none";
  gameBoard.style.display = "block";
  message.textContent = `${currentPlayer}, you're up`;
});
const winningCombos = [
  ["1", "2", "3"],
  ["4", "5", "6"],
  ["7", "8", "9"],
  ["1", "4", "7"],
  ["2", "5", "8"],
  ["3", "6", "9"],
  ["1", "5", "9"],
  ["3", "5", "7"],
];

function checkWinner() {
  return winningCombos.some((combo) => {
    const [a, b, c] = combo;
    const cellA = document.getElementById(a).textContent;
    const cellB = document.getElementById(b).textContent;
    const cellC = document.getElementById(c).textContent;

    return cellA !== "" && cellA === cellB && cellB === cellC;
  });
}
cells.forEach((cell) => {
  cell.addEventListener("click", () => {
    if (cell.textContent !== "" || !gameActive) {
      return;
    }

    cell.textContent = currentSymbol;

    if (checkWinner()) {
      message.textContent = `${currentPlayer} congratulations you won!`;
      gameActive = false;
      return;
    }

    // Switch player and symbol
    if (currentPlayer === player1) {
      currentPlayer = player2;
      currentSymbol = "o";
    } else {
      currentPlayer = player1;
      currentSymbol = "x";
    }

    message.textContent = `${currentPlayer}, you're up`;
  });
});
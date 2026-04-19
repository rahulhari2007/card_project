let symbols = [
    "🍎","🍌","🍇","🍒","🍍","🥝",
    "🍉","🍑","🍓","🥥","🍋","🍈",
    "🍎","🍌","🍇","🍒","🍍","🥝",
    "🍉","🍑","🍓","🥥","🍋","🍈"
];

let firstCard = null;
let secondCard = null;
let lock = false;
let score = 0;

const board = document.getElementById("gameBoard");
const scoreText = document.getElementById("score");
const restartBtn = document.getElementById("restartBtn");

restartBtn.addEventListener("click", startGame);

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

function startGame() {
    board.innerHTML = "";
    score = 0;
    scoreText.innerText = score;

    let shuffled = shuffle([...symbols]);

    shuffled.forEach(symbol => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.dataset.symbol = symbol;
        card.innerText = "";

        card.addEventListener("click", flipCard);

        board.appendChild(card);
    });
}

function flipCard() {
    if (lock || this.classList.contains("flipped")) return;

    this.innerText = this.dataset.symbol;
    this.classList.add("flipped");

    if (!firstCard) {
        firstCard = this;
    } else {
        secondCard = this;
        lock = true;

        if (firstCard.dataset.symbol === secondCard.dataset.symbol) {
            score++;
            scoreText.innerText = score;

            if (score === symbols.length / 2) {
                setTimeout(() => {
                    alert("🎉 You Won!");
                }, 300);
            }

            resetTurn();
        } else {
            setTimeout(() => {
                firstCard.innerText = "";
                secondCard.innerText = "";
                firstCard.classList.remove("flipped");
                secondCard.classList.remove("flipped");
                resetTurn();
            }, 800);
        }
    }
}

function resetTurn() {
    firstCard = null;
    secondCard = null;
    lock = false;
}

// Start game
startGame();
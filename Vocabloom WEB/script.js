console.log("🌸 Welcome to Vocabloom");

/* ==========================================
                GAME STATE
========================================== */

let difficulty = null;

let currentRow = 0;
let currentCol = 0;

let rows = 0;
let cols = 0;

let gameId = null;
let gameOver = false;
let isSubmitting = false;

/* ==========================================
                SCORE
========================================== */

let score =
Number(localStorage.getItem("score")) || 0;

let streak =
Number(localStorage.getItem("streak")) || 0;

let best =
Number(localStorage.getItem("best")) || 0;

/* ==========================================
             DOM REFERENCES
========================================== */

const board =
document.getElementById("gameBoard");

const message =
document.getElementById("message");

const gameSection =
document.getElementById("gameSection");

const startBtn =
document.getElementById("startBtn");

const scoreBox =
document.getElementById("score");

const streakBox =
document.getElementById("streak");

const bestBox =
document.getElementById("best");

/* ==========================================
          UPDATE DASHBOARD
========================================== */

function updateStats() {

    scoreBox.textContent = score;
    streakBox.textContent = streak;
    bestBox.textContent = best;

    localStorage.setItem("score", score);
    localStorage.setItem("streak", streak);
    localStorage.setItem("best", best);
}

updateStats();

/* ==========================================
        DIFFICULTY BUTTONS
========================================== */

const difficultyButtons =
document.querySelectorAll(".difficulty-btn");

difficultyButtons.forEach(button => {

    button.addEventListener("click", () => {

        difficultyButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        difficulty = button.dataset.level;

    });

});

/* ==========================================
            START GAME
========================================== */

startBtn.addEventListener("click", startGame);

async function startGame(event) {

    if (event) {

        event.preventDefault();

    }

    if (startBtn.disabled) {

        return;

    }

    if (!difficulty) {

        message.textContent =
        "🌸 Choose a difficulty first";

        return;

    }

    startBtn.disabled = true;

    startBtn.blur();

    currentRow = 0;
    currentCol = 0;

    gameOver = false;
    isSubmitting = false;

    try {

        const response = await fetch(

            "http://127.0.0.1:5000/new-game",

            {

                method: "POST",

                headers: {

                    "Content-Type":
                    "application/json"

                },

                body: JSON.stringify({

                    difficulty: difficulty

                })

            }

        );

        const data =
        await response.json();

        gameId = data.game_id;

        cols = data.length;

        switch (difficulty) {

            case "easy":

                rows = 10;
                break;

            case "medium":

                rows = 8;
                break;

            case "hard":

                rows = 6;
                break;
        }

        createBoard();

        gameSection.classList.remove("hidden");

        message.textContent =
        `🌷 ${difficulty.toUpperCase()} mode`;

    }

    catch (error) {

        console.error(error);

        message.textContent =
        "❌ Backend not running.";

        startBtn.disabled = false;

    }

}

/* ==========================================
            CREATE BOARD
========================================== */

function createBoard() {

    board.innerHTML = "";

    for (

        let r = 0;

        r < rows;

        r++

    ) {

        const row =
        document.createElement("div");

        row.className =
        "board-row";

        for (

            let c = 0;

            c < cols;

            c++

        ) {

            const tile =
            document.createElement("div");

            tile.className =
            "tile";

            tile.dataset.row = r;

            tile.dataset.col = c;

            row.appendChild(tile);

        }

        board.appendChild(row);

    }

    updateCursor();

}

/* ==========================================
            UPDATE CURSOR
========================================== */

function updateCursor() {

    document
    .querySelectorAll(".tile")
    .forEach(tile => {

        tile.classList.remove("active-tile");

    });

    const row =
    board.children[currentRow];

    if (!row) return;

    const tile =
    row.children[currentCol];

    if (!tile) return;

    tile.classList.add("active-tile");

}
/* ==========================================
            KEYBOARD INPUT
========================================== */

document.addEventListener(
    "keydown",
    handleKeyPress
);

async function handleKeyPress(event) {

    if (gameOver) return;

    if (!gameId) return;

    if (isSubmitting) return;

    if (currentRow >= rows) return;

    const row =
    board.children[currentRow];

    if (!row) return;

    const tiles =
    row.children;

    /* ==========================================
                LEFT ARROW
    ========================================== */

    if (event.key === "ArrowLeft") {

        event.preventDefault();

        if (currentCol > 0) {

            currentCol--;

            updateCursor();

        }

        return;

    }

    /* ==========================================
                RIGHT ARROW
    ========================================== */

    if (event.key === "ArrowRight") {

        event.preventDefault();

        if (currentCol < cols - 1) {

            currentCol++;

            updateCursor();

        }

        return;

    }

    /* ==========================================
                LETTERS
    ========================================== */

    if (

        /^[a-zA-Z]$/.test(event.key)

    ) {

        event.preventDefault();

        tiles[currentCol].textContent =
        event.key.toUpperCase();

        if (currentCol < cols - 1) {

            currentCol++;

        }

        updateCursor();

        return;

    }

    /* ==========================================
                BACKSPACE
    ========================================== */

    if (

        event.key === "Backspace"

    ) {

        event.preventDefault();

        if (

            tiles[currentCol].textContent !== ""

        ) {

            tiles[currentCol].textContent = "";

        }

        else if (

            currentCol > 0

        ) {

            currentCol--;

            tiles[currentCol].textContent = "";

        }

        updateCursor();

        return;

    }

    /* ==========================================
                ENTER
    ========================================== */

    if (

        event.key !== "Enter"

    ) return;

    event.preventDefault();

    let guess = "";

    for (

        let i = 0;

        i < cols;

        i++

    ) {

        guess +=
        tiles[i].textContent;

    }

    let complete = true;

    for (let i = 0; i < cols; i++) {

        if (tiles[i].textContent === "") {

            complete = false;
            break;

        }

    }

    if (!complete) {

        message.textContent =
        "⚠️ Complete the word first";

        return;

    }

    isSubmitting = true;

    try {

        const response =
        await fetch(

            "http://127.0.0.1:5000/check-guess",

            {

                method: "POST",

                headers: {

                    "Content-Type":
                    "application/json"

                },

                body: JSON.stringify({

                    game_id:
                    gameId,

                    guess:
                    guess

                })

            }

        );

        const data =
        await response.json();

        /* ==========================================
                INVALID WORD
        ========================================== */

        if (!data.valid) {

            row.classList.add("shake");

            message.textContent =
            data.message;

            setTimeout(() => {

                row.classList.remove("shake");

            }, 500);

            for (

                let i = 0;

                i < cols;

                i++

            ) {

                tiles[i].textContent = "";

            }

            currentCol = 0;

            updateCursor();

            isSubmitting = false;

            return;

        }

        /* ==========================================
                VALID WORD
        ========================================== */

        colorTiles(

            tiles,

            data.result

        );

        if (data.won) {

            finishWin(

                data.attempts

            );

            isSubmitting = false;

            return;

        }

        currentRow++;

        currentCol = 0;

        updateCursor();

        if (

            currentRow >= rows

        ) {

            finishLoss(

                data.secret_word

            );

            isSubmitting = false;

            return;

        }

        showSassyComment();

    }

    catch {

        message.textContent =
        "⚠️ Connection error.";

    }

    isSubmitting = false;

}
/* ==========================================
                TILE COLORS
========================================== */

function colorTiles(tiles, result) {

    for (let i = 0; i < result.length; i++) {

        tiles[i].classList.remove(
            "correct",
            "present",
            "absent"
        );

        if (result[i] === "green") {

            tiles[i].classList.add("correct");

        }

        else if (result[i] === "yellow") {

            tiles[i].classList.add("present");

        }

        else {

            tiles[i].classList.add("absent");

        }

    }

}

/* ==========================================
                WIN
========================================== */

function finishWin(attempts) {

    gameOver = true;

    startBtn.disabled = false;

    let earned = 10;

    if (attempts === 1) {

        earned = 25;

    }

    else if (attempts === 2) {

        earned = 20;

    }

    else if (attempts === 3) {

        earned = 15;

    }

    score += earned;

    streak++;

    if (streak > best) {

        best = streak;

    }

    updateStats();

    message.textContent =
    `🌸 Perfect Bloom! +${earned} points`;

}

/* ==========================================
                LOSS
========================================== */

function finishLoss(secretWord) {

    gameOver = true;

    startBtn.disabled = false;

    streak = 0;

    updateStats();

    message.textContent =
    `💀 The bloom has wilted. Word: ${secretWord}`;

}

/* ==========================================
            SASSY COMMENTS
========================================== */

function showSassyComment() {

    const comments = [

        "💅 Interesting choice bestie.",

        "🌸 Close enough to hurt.",

        "✨ English is crying.",

        "🫠 That was brave.",

        "🌷 One bloom closer.",

        "💖 Keep blooming.",

        "👀 I saw what you did there.",

        "🌼 Not terrible actually.",

        "💀 The dictionary felt that.",

        "🌸 You've got this!"

    ];

    const random =

    Math.floor(

        Math.random() *

        comments.length

    );

    message.textContent =

    comments[random];

}

/* ==========================================
            RESTART GAME
========================================== */

function resetGame() {

    currentRow = 0;

    currentCol = 0;

    rows = 0;

    cols = 0;

    gameId = null;

    gameOver = false;

    isSubmitting = false;

    board.innerHTML = "";

    gameSection.classList.add("hidden");

    message.textContent = "";

    startBtn.disabled = false;

}

/* ==========================================
            OPTIONAL RESTART BUTTON
========================================== */

const restartBtn =

document.getElementById("restartBtn");

if (restartBtn) {

    restartBtn.addEventListener(

        "click",

        resetGame

    );

}
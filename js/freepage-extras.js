// =====================================================
// freepage-extras.js — Countdown Tahun Baru & Tic Tac Toe
// =====================================================

// ---------- 1) COUNTDOWN MENUJU TAHUN BARU 2027 (31 DESEMBER 2026) ----------
const countdownDays = document.getElementById("cdDays");
const countdownHours = document.getElementById("cdHours");
const countdownMinutes = document.getElementById("cdMinutes");
const countdownSeconds = document.getElementById("cdSeconds");
const countdownMessage = document.getElementById("cdMessage");

// Target tepat tengah malam pergantian 31 Desember 2026 -> 1 Januari 2027
const newYearTarget = new Date(2027, 0, 1, 0, 0, 0).getTime();

function padZero(num) {
    return String(num).padStart(2, "0");
}

function updateCountdown() {
    if (!countdownDays || !countdownHours || !countdownMinutes || !countdownSeconds) return;

    const now = Date.now();
    const diff = newYearTarget - now;

    if (diff <= 0) {
        countdownDays.textContent = "00";
        countdownHours.textContent = "00";
        countdownMinutes.textContent = "00";
        countdownSeconds.textContent = "00";
        if (countdownMessage) {
            countdownMessage.textContent = "Selamat Tahun Baru 2027! Semoga tahun ini penuh berkat dan pencapaian baru.";
        }
        return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    countdownDays.textContent = padZero(days);
    countdownHours.textContent = padZero(hours);
    countdownMinutes.textContent = padZero(minutes);
    countdownSeconds.textContent = padZero(seconds);
}

if (countdownDays) {
    updateCountdown();
    setInterval(updateCountdown, 1000);
}


// ---------- 2) MINI GAME: TIC TAC TOE ----------
const tttCells = Array.from(document.querySelectorAll("[data-ttt-cell]"));
const tttStatus = document.getElementById("tttStatus");
const tttResetBtn = document.getElementById("tttReset");
const tttResetScoreBtn = document.getElementById("tttResetScore");
const tttModeBtn = document.getElementById("tttModeToggle");
const tttScoreX = document.getElementById("tttScoreX");
const tttScoreDraw = document.getElementById("tttScoreDraw");
const tttScoreO = document.getElementById("tttScoreO");

const WIN_LINES = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
];

let board = Array(9).fill("");
let currentPlayer = "X";
let gameOver = false;
let vsComputer = true;
let scores = { X: 0, O: 0, draw: 0 };

function findWinner(b) {
    for (let i = 0; i < WIN_LINES.length; i++) {
        const [a, c, d] = WIN_LINES[i];
        if (b[a] && b[a] === b[c] && b[a] === b[d]) {
            return { winner: b[a], line: WIN_LINES[i] };
        }
    }
    return null;
}

function updateScoreboard() {
    if (tttScoreX) tttScoreX.textContent = scores.X;
    if (tttScoreDraw) tttScoreDraw.textContent = scores.draw;
    if (tttScoreO) tttScoreO.textContent = scores.O;
}

function renderBoard(winLine) {
    tttCells.forEach(function (cell, index) {
        const val = board[index];
        cell.textContent = val;
        cell.disabled = Boolean(val) || gameOver;

        const isWinCell = winLine && winLine.includes(index);
        cell.classList.toggle("bg-green-700", Boolean(isWinCell));
        cell.classList.toggle("text-white", Boolean(isWinCell));
        cell.classList.toggle("bg-white", !isWinCell);
        cell.classList.toggle("text-green-700", !isWinCell && val === "X");
        cell.classList.toggle("text-[#16708D]", !isWinCell && val === "O");
    });
}

function pickComputerMove() {
    const empty = board
        .map(function (v, idx) { return v === "" ? idx : -1; })
        .filter(function (idx) { return idx !== -1; });

    if (empty.length === 0) return -1;

    // 1) Menang langsung jika bisa
    for (let i = 0; i < empty.length; i++) {
        const copy = board.slice();
        copy[empty[i]] = "O";
        if (findWinner(copy)) return empty[i];
    }

    // 2) Blokir langkah menang X
    for (let i = 0; i < empty.length; i++) {
        const copy = board.slice();
        copy[empty[i]] = "X";
        if (findWinner(copy)) return empty[i];
    }

    // 3) Ambil tengah atau acak
    if (board[4] === "") return 4;
    return empty[Math.floor(Math.random() * empty.length)];
}

function handleMove(index) {
    if (gameOver || board[index]) return;

    board[index] = currentPlayer;
    const result = findWinner(board);

    if (result) {
        gameOver = true;
        scores[result.winner] += 1;
        updateScoreboard();
        renderBoard(result.line);
        if (tttStatus) {
            tttStatus.textContent = "Pemenang: Pemain " + result.winner + "!";
        }
        return;
    }

    if (!board.includes("")) {
        gameOver = true;
        scores.draw += 1;
        updateScoreboard();
        renderBoard(null);
        if (tttStatus) tttStatus.textContent = "Hasil Seri!";
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    renderBoard(null);

    if (tttStatus) {
        tttStatus.textContent = vsComputer && currentPlayer === "O"
            ? "Giliran: Komputer (O)..."
            : "Giliran: Pemain " + currentPlayer;
    }

    if (vsComputer && currentPlayer === "O" && !gameOver) {
        setTimeout(function () {
            const move = pickComputerMove();
            if (move !== -1) handleMove(move);
        }, 280);
    }
}

function resetBoard() {
    board = Array(9).fill("");
    currentPlayer = "X";
    gameOver = false;
    renderBoard(null);
    if (tttStatus) tttStatus.textContent = "Giliran: Pemain X";
}

if (tttCells.length === 9) {
    tttCells.forEach(function (cell, index) {
        cell.addEventListener("click", function () {
            if (vsComputer && currentPlayer === "O") return;
            handleMove(index);
        });
    });

    if (tttResetBtn) {
        tttResetBtn.addEventListener("click", resetBoard);
    }

    if (tttResetScoreBtn) {
        tttResetScoreBtn.addEventListener("click", function () {
            scores = { X: 0, O: 0, draw: 0 };
            updateScoreboard();
            resetBoard();
        });
    }

    if (tttModeBtn) {
        tttModeBtn.addEventListener("click", function () {
            vsComputer = !vsComputer;
            tttModeBtn.textContent = vsComputer ? "Mode: Lawan Komputer" : "Mode: 2 Pemain";
            resetBoard();
        });
    }

    resetBoard();
}

let X = 'X';
let O = 'O';
let currentPlayer = X;
let board = [
    ['', '', ''],
    ['', '', ''],
    ['', '', '']
];
let gameInProgress = true;

function makeMove(row, col) {
    if (gameInProgress && board[row][col] === '') {
        board[row][col] = currentPlayer;
        document.getElementById('status').textContent = `Player ${currentPlayer}'s turn`;
        document.querySelector(`#game-board .row:nth-child(${row + 1}) .cell:nth-child(${col + 1})`).textContent = currentPlayer;
        if (checkWin(row, col)) {
            document.getElementById('status').textContent = `Player ${currentPlayer} wins!`;
            gameInProgress = false;
        } else if (checkTie()) {
            document.getElementById('status').textContent = 'It\'s a tie!';
            gameInProgress = false;
        } else {
            currentPlayer = (currentPlayer === X) ? O : X;
        }
    }
}

function checkWin(row, col) {
    return (checkRow(row) || checkColumn(col) || checkDiagonals());
}

function checkRow(row) {
    return (board[row][0] === currentPlayer && board[row][1] === currentPlayer && board[row][2] === currentPlayer);
}

function checkColumn(col) {
    return (board[0][col] === currentPlayer && board[1][col] === currentPlayer && board[2][col] === currentPlayer);
}

function checkDiagonals() {
    return (
        (board[0][0] === currentPlayer && board[1][1] === currentPlayer && board[2][2] === currentPlayer) ||
        (board[0][2] === currentPlayer && board[1][1] === currentPlayer && board[2][0] === currentPlayer)
    );
}

function checkTie() {
    for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 3; col++) {
            if (board[row][col] === '') {
                return false;
            }
        }
    }
    return true;
}

function resetGame() {
    currentPlayer = X;
    board = [
        ['', '', ''],
        ['', '', ''],
        ['', '', '']
    ];
    gameInProgress = true;
    document.getElementById('status').textContent = 'Player X\'s turn';
    document.querySelectorAll('.cell').forEach(cell => cell.textContent = '');
}

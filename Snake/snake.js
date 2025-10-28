var canvas = document.getElementById('game');
var context = canvas.getContext('2d');
var score = 0;
var highScore = localStorage.getItem('highScore') || 0;
document.getElementById('high-score').textContent = highScore;

var grid = 16;
var count = 0;

var directionChanged = false;

let animationId = null;

let gameStarted = false;

var snake = {
x: 160,
y: 160,

dx: grid,
dy: 0,

cells: [],

maxCells: 4
};

var apple = {
x: 320,
y: 320
};

function getRandomInt(min, max) {
return Math.floor(Math.random() * (max - min)) + min;
}

document.getElementById('start-btn').addEventListener('click', function() {
    if (!gameStarted) {
        gameStarted = true;
        animationId = requestAnimationFrame(loop);
    }
});

// game loop
function loop() {
animationId = requestAnimationFrame(loop);

if (++count < 4) {
    return;
}

count = 0;
context.clearRect(0,0,canvas.width,canvas.height);

snake.x += snake.dx;
snake.y += snake.dy;

if (snake.x < 0) {
    snake.x = canvas.width - grid;
}
else if (snake.x >= canvas.width) {
    snake.x = 0;
}

if (snake.y < 0) {
    snake.y = canvas.height - grid;
}
else if (snake.y >= canvas.height) {
    snake.y = 0;
}

snake.cells.unshift({x: snake.x, y: snake.y});

if (snake.cells.length > snake.maxCells) {
    snake.cells.pop();
}

context.fillStyle = '#ff0000ff'; // rosa neon
context.shadowColor = 'rgba(252, 0, 0, 1)';
context.shadowBlur = 10;
context.fillRect(apple.x, apple.y, grid-1, grid-1);

context.fillStyle = '#00ff88'; // verde neon
context.shadowColor = '#00ff88';
context.shadowBlur = 10;

snake.cells.forEach(function(cell, index) {
    
    context.fillRect(cell.x, cell.y, grid-1, grid-1);
    
    if (cell.x === apple.x && cell.y === apple.y) {
        snake.maxCells++;
        score++;
        document.getElementById('score').textContent = score;

        apple.x = getRandomInt(0, 25) * grid;
        apple.y = getRandomInt(0, 25) * grid;
    }
    
    for (var i = index + 1; i < snake.cells.length; i++) {

    if (cell.x === snake.cells[i].x && cell.y === snake.cells[i].y) {
        cancelAnimationFrame(animationId);

        // Check and update high score
        if (score > highScore) {
            highScore = score;
            localStorage.setItem('highScore', highScore);
            document.getElementById('high-score').textContent = highScore;
        }

        // Reset game
        score = 0;
        document.getElementById('score').textContent = score;
        
        snake.x = 160;
        snake.y = 160;
        snake.cells = [];
        snake.maxCells = 4;
        snake.dx = grid;
        snake.dy = 0;
        gameStarted = false;
        return;
    }
    }
});
directionChanged = false;
}

document.addEventListener('keydown', function(e) {
    if (directionChanged) return;

    switch (e.code) {
        //move up
        case 'KeyW':
        case 'ArrowUp':
            if (snake.dy === 0) {
                snake.dy = -grid;
                snake.dx = 0;
                directionChanged = true;
            }
        break;

        // Move left
        case 'KeyA':
        case 'ArrowLeft':
            if (snake.dx === 0) {
                snake.dx = -grid;
                snake.dy = 0;
                directionChanged = true;
            }
        break;

        // Move Down
        case 'KeyS':
        case 'ArrowDown':
            if (snake.dy === 0) {
                snake.dy = grid;
                snake.dx = 0;
                directionChanged = true;
            }
        break;
            
        // Move right
        case 'KeyD':
        case 'ArrowRight':
            if (snake.dx === 0) {
                snake.dx = grid;
                snake.dy = 0;
                directionChanged = true;
            }
        break;
    }
});
// game.js
document.addEventListener('DOMContentLoaded', function() {
    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');
    const startBtn = document.getElementById('startBtn');
    const resetBtn = document.getElementById('resetBtn');
    const scoreElement = document.getElementById('score');

    // Game variables
    let gameRunning = false;
    let score = 0;
    let gravity = 0.5;
    let jumpStrength = -12;
    let groundY = canvas.height - 50;

    // Player
    let player = {
        x: 50,
        y: groundY - 50,
        width: 30,
        height: 50,
        velocityY: 0,
        onGround: true,
        color: '#d63384'
    };

    // Obstacles
    let obstacles = [];
    let obstacleSpeed = 3;

    // Coins
    let coins = [];
    let coinSpeed = 3;

    // Keys
    let keys = {};

    // Event listeners
    document.addEventListener('keydown', function(e) {
        keys[e.code] = true;
        if (e.code === 'Space' && player.onGround) {
            player.velocityY = jumpStrength;
            player.onGround = false;
        }
    });

    document.addEventListener('keyup', function(e) {
        keys[e.code] = false;
    });

    startBtn.addEventListener('click', startGame);
    resetBtn.addEventListener('click', resetGame);

    function startGame() {
        if (!gameRunning) {
            gameRunning = true;
            gameLoop();
        }
    }

    function resetGame() {
        gameRunning = false;
        score = 0;
        player.x = 50;
        player.y = groundY - 50;
        player.velocityY = 0;
        player.onGround = true;
        obstacles = [];
        coins = [];
        updateScore();
        draw();
    }

    function updateScore() {
        scoreElement.textContent = `Score: ${score}`;
    }

    function createObstacle() {
        if (Math.random() < 0.01) {
            obstacles.push({
                x: canvas.width,
                y: groundY - 30,
                width: 20,
                height: 30,
                color: '#8B4513'
            });
        }
    }

    function createCoin() {
        if (Math.random() < 0.005) {
            coins.push({
                x: canvas.width,
                y: groundY - 80 - Math.random() * 50,
                width: 15,
                height: 15,
                color: '#FFD700'
            });
        }
    }

    function update() {
        // Player movement
        if (keys['ArrowLeft'] && player.x > 0) {
            player.x -= 5;
        }
        if (keys['ArrowRight'] && player.x < canvas.width - player.width) {
            player.x += 5;
        }

        // Gravity
        player.velocityY += gravity;
        player.y += player.velocityY;

        // Ground collision
        if (player.y >= groundY - player.height) {
            player.y = groundY - player.height;
            player.velocityY = 0;
            player.onGround = true;
        }

        // Update obstacles
        for (let i = obstacles.length - 1; i >= 0; i--) {
            obstacles[i].x -= obstacleSpeed;

            // Collision with player
            if (player.x < obstacles[i].x + obstacles[i].width &&
                player.x + player.width > obstacles[i].x &&
                player.y < obstacles[i].y + obstacles[i].height &&
                player.y + player.height > obstacles[i].y) {
                gameOver();
            }

            // Remove off-screen obstacles
            if (obstacles[i].x + obstacles[i].width < 0) {
                obstacles.splice(i, 1);
            }
        }

        // Update coins
        for (let i = coins.length - 1; i >= 0; i--) {
            coins[i].x -= coinSpeed;

            // Collision with player
            if (player.x < coins[i].x + coins[i].width &&
                player.x + player.width > coins[i].x &&
                player.y < coins[i].y + coins[i].height &&
                player.y + player.height > coins[i].y) {
                score += 10;
                updateScore();
                coins.splice(i, 1);
            }

            // Remove off-screen coins
            if (coins[i].x + coins[i].width < 0) {
                coins.splice(i, 1);
            }
        }

        // Create new obstacles and coins
        createObstacle();
        createCoin();
    }

    function draw() {
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw ground
        ctx.fillStyle = '#228B22';
        ctx.fillRect(0, groundY, canvas.width, 50);

        // Draw player
        ctx.fillStyle = player.color;
        ctx.fillRect(player.x, player.y, player.width, player.height);

        // Draw obstacles
        obstacles.forEach(obstacle => {
            ctx.fillStyle = obstacle.color;
            ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
        });

        // Draw coins
        coins.forEach(coin => {
            ctx.fillStyle = coin.color;
            ctx.beginPath();
            ctx.arc(coin.x + coin.width/2, coin.y + coin.height/2, coin.width/2, 0, Math.PI * 2);
            ctx.fill();
        });
    }

    function gameOver() {
        gameRunning = false;
        alert(`Game Over! Your score: ${score}`);
    }

    function gameLoop() {
        if (gameRunning) {
            update();
            draw();
            requestAnimationFrame(gameLoop);
        }
    }

    // Initial draw
    draw();
});
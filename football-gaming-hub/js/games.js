// js/games.js
// Initialize games
function initGames() {
    // Add click events to game cards
    document.querySelectorAll('.game-play').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            if (this.textContent === 'Play Now') {
                const target = this.getAttribute('href');
                if (target) {
                    router.navigateTo(target);
                }
            } else {
                alert('This game is coming soon! Stay tuned for updates.');
            }
        });
    });
}

// Penalty Shootout Game
function initPenaltyGame() {
    const canvas = document.getElementById('game-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const startBtn = document.getElementById('start-game');
    const kickBtn = document.getElementById('kick-btn');
    const scoreDisplay = document.getElementById('game-score');
    const attemptsDisplay = document.getElementById('game-attempts');
    const coinsDisplay = document.getElementById('game-coins');
    
    let score = 0;
    let attempts = 0;
    let maxAttempts = 5;
    let coinsEarned = 0;
    let gameActive = false;
    
    // Game elements
    const goal = {
        x: canvas.width / 2,
        y: 100,
        width: 200,
        height: 80
    };
    
    const goalkeeper = {
        x: canvas.width / 2,
        y: goal.y + goal.height / 2,
        width: 60,
        height: 80,
        direction: 1, // 1 for right, -1 for left
        speed: 3
    };
    
    const ball = {
        x: canvas.width / 2,
        y: canvas.height - 50,
        radius: 15,
        kicked: false,
        targetX: 0,
        targetY: 0,
        speed: 10
    };
    
    // Draw function
    function draw() {
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw field
        ctx.fillStyle = '#2ecc71';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Draw goal
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(
            goal.x - goal.width / 2,
            goal.y,
            goal.width,
            goal.height
        );
        
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 2;
        ctx.strokeRect(
            goal.x - goal.width / 2,
            goal.y,
            goal.width,
            goal.height
        );
        
        // Draw goalkeeper
        ctx.fillStyle = '#e74c3c';
        ctx.fillRect(
            goalkeeper.x - goalkeeper.width / 2,
            goalkeeper.y - goalkeeper.height / 2,
            goalkeeper.width,
            goalkeeper.height
        );
        
        // Draw ball
        ctx.fillStyle = '#000000';
        ctx.beginPath();
        ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
        ctx.fill();
        
        // Draw pentagon pattern on ball
        ctx.fillStyle = '#ffffff';
        for (let i = 0; i < 5; i++) {
            const angle = (i * 2 * Math.PI / 5) - Math.PI / 2;
            const pentX = ball.x + ball.radius * 0.7 * Math.cos(angle);
            const pentY = ball.y + ball.radius * 0.7 * Math.sin(angle);
            ctx.beginPath();
            ctx.arc(pentX, pentY, ball.radius / 5, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    // Start game function
    function startGame() {
        score = 0;
        attempts = 0;
        coinsEarned = 0;
        gameActive = true;
        
        scoreDisplay.textContent = score;
        attemptsDisplay.textContent = `${attempts}/${maxAttempts}`;
        coinsDisplay.textContent = coinsEarned;
        
        startBtn.disabled = true;
        kickBtn.disabled = false;
        
        nextAttempt();
    }
    
    // Next attempt function
    function nextAttempt() {
        if (attempts >= maxAttempts) {
            endGame();
            return;
        }
        
        ball.x = canvas.width / 2;
        ball.y = canvas.height - 50;
        ball.kicked = false;
        
        attempts++;
        attemptsDisplay.textContent = `${attempts}/${maxAttempts}`;
        
        // Reset goalkeeper position
        goalkeeper.x = canvas.width / 2;
        goalkeeper.direction = Math.random() > 0.5 ? 1 : -1;
        
        draw();
    }
    
    // Kick preparation
    function prepareKick() {
        if (!gameActive || ball.kicked) return;
        
        // Show target selection UI
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.font = '20px Montserrat';
        ctx.fillStyle = 'white';
        ctx.textAlign = 'center';
        ctx.fillText('Click where you want to shoot', canvas.width / 2, canvas.height / 2);
    }
    
    // Handle canvas click
    function handleCanvasClick(e) {
        if (!gameActive || ball.kicked) return;
        
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Only process clicks in the goal area
        if (y < canvas.height / 2) {
            ball.targetX = x;
            ball.targetY = y;
            ball.kicked = true;
            animateKick();
        }
    }
    
    // Animate kick
    function animateKick() {
        if (!gameActive) return;
        
        // Move ball toward target
        const dx = ball.targetX - ball.x;
        const dy = ball.targetY - ball.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance > ball.speed) {
            ball.x += (dx / distance) * ball.speed;
            ball.y += (dy / distance) * ball.speed;
        } else {
            ball.x = ball.targetX;
            ball.y = ball.targetY;
            checkGoal();
            return;
        }
        
        // Move goalkeeper
        goalkeeper.x += goalkeeper.speed * goalkeeper.direction;
        
        // Change direction if at edges
        if (goalkeeper.x < goal.x - goal.width / 2 + goalkeeper.width / 2) {
            goalkeeper.direction = 1;
        } else if (goalkeeper.x > goal.x + goal.width / 2 - goalkeeper.width / 2) {
            goalkeeper.direction = -1;
        }
        
        draw();
        requestAnimationFrame(animateKick);
    }
    
    // Check if goal was scored
    function checkGoal() {
        const ballInGoal = (
            ball.x > goal.x - goal.width / 2 &&
            ball.x < goal.x + goal.width / 2 &&
            ball.y > goal.y &&
            ball.y < goal.y + goal.height
        );
        
        const goalkeeperSaved = (
            ball.x > goalkeeper.x - goalkeeper.width / 2 &&
            ball.x < goalkeeper.x + goalkeeper.width / 2 &&
            ball.y > goalkeeper.y - goalkeeper.height / 2 &&
            ball.y < goalkeeper.y + goalkeeper.height / 2
        );
        
        if (ballInGoal && !goalkeeperSaved) {
            // Goal!
            score++;
            scoreDisplay.textContent = score;
            
            // Award coins
            coinsEarned += 10;
            coinsDisplay.textContent = coinsEarned;
            
            // Update user coins if logged in
            if (typeof userManager !== 'undefined') {
                userManager.updateUserCoins(10);
            }
            
            // Show success message
            showMessage('GOAL! +10 coins', 'success');
        } else {
            // Missed
            showMessage('Missed!', 'error');
        }
        
        // Brief pause before next attempt
        setTimeout(() => {
            nextAttempt();
        }, 1500);
    }
    
    // End game function
    function endGame() {
        gameActive = false;
        
        startBtn.disabled = false;
        kickBtn.disabled = true;
        
        // Update user stats
        if (typeof userManager !== 'undefined') {
            userManager.updateUserStats(1, score);
        }
        
        // Show game over message
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.font = '30px Montserrat';
        ctx.fillStyle = 'white';
        ctx.textAlign = 'center';
        ctx.fillText('Game Over!', canvas.width / 2, canvas.height / 2 - 30);
        
        ctx.font = '20px Montserrat';
        ctx.fillText(`Final Score: ${score}`, canvas.width / 2, canvas.height / 2 + 10);
        ctx.fillText(`Coins Earned: ${coinsEarned}`, canvas.width / 2, canvas.height / 2 + 40);
        
        ctx.fillText('Click "Start Game" to play again', canvas.width / 2, canvas.height / 2 + 100);
    }
    
    // Show message function
    function showMessage(text, type) {
        ctx.font = '20px Montserrat';
        ctx.textAlign = 'center';
        
        if (type === 'success') {
            ctx.fillStyle = '#27ae60';
        } else {
            ctx.fillStyle = '#e74c3c';
        }
        
        ctx.fillText(text, canvas.width / 2, canvas.height / 2);
    }
    
    // Event listeners
    startBtn.addEventListener('click', startGame);
    kickBtn.addEventListener('click', prepareKick);
    canvas.addEventListener('click', handleCanvasClick);
    
    // Initial draw
    draw();
}
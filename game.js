// Tank Battle Game
// Main game logic

// Game variables
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const playerHealthEl = document.getElementById('playerHealth');
const enemiesLeftEl = document.getElementById('enemiesLeft');
const scoreEl = document.getElementById('score');
const ammoEl = document.getElementById('ammo');
const levelEl = document.getElementById('level');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const restartBtn = document.getElementById('restartBtn');
const soundBtn = document.getElementById('soundBtn');
const difficultySelect = document.getElementById('difficulty');
const gameOverModal = document.getElementById('gameOverModal');
const levelCompleteModal = document.getElementById('levelCompleteModal');
const finalScoreEl = document.getElementById('finalScore');
const finalLevelEl = document.getElementById('finalLevel');
const playAgainBtn = document.getElementById('playAgainBtn');
const nextLevelBtn = document.getElementById('nextLevelBtn');
const completedLevelEl = document.getElementById('completedLevel');
const fullscreenBtn = document.getElementById('fullscreenBtn');
const helpBtn = document.getElementById('helpBtn');

// Game state
let game = {
    running: false,
    paused: false,
    sound: true,
    score: 0,
    level: 1,
    playerHealth: 100,
    ammo: 30,
    enemies: [],
    bullets: [],
    enemyBullets: [],
    powerUps: [],
    obstacles: [],
    lastTime: 0,
    keys: {},
    difficulty: 'medium'
};

// Player tank
const player = {
    x: canvas.width / 2,
    y: canvas.height - 80,
    width: 40,
    height: 40,
    speed: 5,
    color: '#00d2ff',
    direction: 0, // in radians
    lastShot: 0,
    shootDelay: 300, // ms
    invulnerable: false,
    invulnerableTime: 0
};

// Difficulty settings
const difficultySettings = {
    easy: {
        enemySpeed: 1.5,
        enemyHealth: 1,
        enemyShootDelay: 2000,
        enemyCount: 3,
        powerUpChance: 0.1
    },
    medium: {
        enemySpeed: 2,
        enemyHealth: 2,
        enemyShootDelay: 1500,
        enemyCount: 5,
        powerUpChance: 0.07
    },
    hard: {
        enemySpeed: 2.5,
        enemyHealth: 3,
        enemyShootDelay: 1000,
        enemyCount: 7,
        powerUpChance: 0.05
    }
};

// Initialize game
function init() {
    game.running = false;
    game.paused = false;
    game.score = 0;
    game.level = 1;
    game.playerHealth = 100;
    game.ammo = 30;
    game.enemies = [];
    game.bullets = [];
    game.enemyBullets = [];
    game.powerUps = [];
    game.obstacles = [];
    game.difficulty = difficultySelect.value;

    player.x = canvas.width / 2;
    player.y = canvas.height - 80;
    player.direction = 0;
    player.invulnerable = false;

    // Create obstacles
    createObstacles();

    updateUI();
    hideModals();
}

function createObstacles() {
    game.obstacles = [];
    // Create some random obstacles
    for (let i = 0; i < 8; i++) {
        game.obstacles.push({
            x: Math.random() * (canvas.width - 60) + 30,
            y: Math.random() * (canvas.height - 200) + 100,
            width: 60,
            height: 60,
            color: '#555'
        });
    }
}

function spawnEnemies() {
    const settings = difficultySettings[game.difficulty];
    const count = settings.enemyCount + game.level - 1;

    for (let i = 0; i < count; i++) {
        game.enemies.push({
            x: Math.random() * (canvas.width - 40) + 20,
            y: Math.random() * (canvas.height / 2) + 20,
            width: 35,
            height: 35,
            speed: settings.enemySpeed,
            health: settings.enemyHealth,
            color: '#ff4757',
            direction: Math.random() * Math.PI * 2,
            lastShot: 0,
            shootDelay: settings.enemyShootDelay,
            targetX: Math.random() * canvas.width,
            targetY: Math.random() * (canvas.height / 2)
        });
    }
}

function updateUI() {
    playerHealthEl.textContent = game.playerHealth;
    enemiesLeftEl.textContent = game.enemies.length;
    scoreEl.textContent = game.score;
    ammoEl.textContent = game.ammo;
    levelEl.textContent = game.level;
}

function hideModals() {
    gameOverModal.style.display = 'none';
    levelCompleteModal.style.display = 'none';
}

// Drawing functions
function drawTank(tank, isPlayer = false) {
    ctx.save();
    ctx.translate(tank.x, tank.y);
    ctx.rotate(tank.direction);

    // Tank body
    ctx.fillStyle = tank.color;
    ctx.fillRect(-tank.width / 2, -tank.height / 2, tank.width, tank.height);

    // Tank turret
    ctx.fillStyle = isPlayer ? '#ffdd59' : '#ff6b81';
    ctx.fillRect(-5, -15, 10, 30);

    // Tank tracks
    ctx.fillStyle = '#333';
    ctx.fillRect(-tank.width / 2 - 5, -tank.height / 2 - 3, tank.width + 10, 6);
    ctx.fillRect(-tank.width / 2 - 5, tank.height / 2 - 3, tank.width + 10, 6);

    // Player shield when invulnerable
    if (isPlayer && player.invulnerable) {
        ctx.strokeStyle = '#00d2ff';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, tank.width / 2 + 10, 0, Math.PI * 2);
        ctx.stroke();
    }

    ctx.restore();
}

function drawBullet(bullet) {
    ctx.fillStyle = bullet.color;
    ctx.beginPath();
    ctx.arc(bullet.x, bullet.y, bullet.radius, 0, Math.PI * 2);
    ctx.fill();
}

function drawObstacle(obstacle) {
    ctx.fillStyle = obstacle.color;
    ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);

    // Brick pattern
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            ctx.strokeRect(
                obstacle.x + i * (obstacle.width / 3),
                obstacle.y + j * (obstacle.height / 3),
                obstacle.width / 3,
                obstacle.height / 3
            );
        }
    }
}

function drawPowerUp(powerUp) {
    ctx.save();
    ctx.translate(powerUp.x, powerUp.y);

    // Pulsing effect
    const pulse = Math.sin(Date.now() / 200) * 3 + 10;

    ctx.fillStyle = powerUp.color;
    ctx.beginPath();
    ctx.arc(0, 0, pulse, 0, Math.PI * 2);
    ctx.fill();

    // Icon
    ctx.fillStyle = '#fff';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(powerUp.type === 'health' ? '♥' : powerUp.type === 'ammo' ? '⚡' : '🛡️', 0, 0);

    ctx.restore();
}

// Game logic
function updatePlayer(deltaTime) {
    // Movement
    let moveX = 0;
    let moveY = 0;

    if (game.keys['w'] || game.keys['ArrowUp']) moveY -= player.speed;
    if (game.keys['s'] || game.keys['ArrowDown']) moveY += player.speed;
    if (game.keys['a'] || game.keys['ArrowLeft']) moveX -= player.speed;
    if (game.keys['d'] || game.keys['ArrowRight']) moveX += player.speed;

    // Normalize diagonal movement
    if (moveX !== 0 && moveY !== 0) {
        moveX *= 0.7071;
        moveY *= 0.7071;
    }

    // Update position with boundary checking
    player.x = Math.max(player.width / 2, Math.min(canvas.width - player.width / 2, player.x + moveX));
    player.y = Math.max(player.height / 2, Math.min(canvas.height - player.height / 2, player.y + moveY));

    // Update direction based on movement or mouse
    if (moveX !== 0 || moveY !== 0) {
        player.direction = Math.atan2(moveY, moveX);
    }

    // Shooting
    if (game.keys[' '] && game.ammo > 0) { // Spacebar
        const currentTime = Date.now();
        if (currentTime - player.lastShot > player.shootDelay) {
            shootBullet(player);
            player.lastShot = currentTime;
            game.ammo--;
            updateUI();
        }
    }

    // Invulnerability timer
    if (player.invulnerable) {
        player.invulnerableTime -= deltaTime;
        if (player.invulnerableTime <= 0) {
            player.invulnerable = false;
        }
    }
}

function shootBullet(shooter, isEnemy = false) {
    const bullet = {
        x: shooter.x + Math.cos(shooter.direction) * (shooter.width / 2 + 5),
        y: shooter.y + Math.sin(shooter.direction) * (shooter.height / 2 + 5),
        radius: 5,
        speed: isEnemy ? 7 : 10,
        direction: shooter.direction,
        color: isEnemy ? '#ff4757' : '#ffdd59'
    };

    if (isEnemy) {
        game.enemyBullets.push(bullet);
    } else {
        game.bullets.push(bullet);
    }

    // Play shoot sound
    if (game.sound) {
        playShootSound();
    }
}

function updateEnemies(deltaTime) {
    const settings = difficultySettings[game.difficulty];

    for (let i = game.enemies.length - 1; i >= 0; i--) {
        const enemy = game.enemies[i];

        // Move towards target
        const dx = enemy.targetX - enemy.x;
        const dy = enemy.targetY - enemy.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 10) {
            // New random target
            enemy.targetX = Math.random() * canvas.width;
            enemy.targetY = Math.random() * (canvas.height / 2);
        } else {
            enemy.x += (dx / distance) * enemy.speed;
            enemy.y += (dy / distance) * enemy.speed;
            enemy.direction = Math.atan2(dy, dx);
        }

        // Keep within bounds
        enemy.x = Math.max(enemy.width / 2, Math.min(canvas.width - enemy.width / 2, enemy.x));
        enemy.y = Math.max(enemy.height / 2, Math.min(canvas.height / 2 - enemy.height / 2, enemy.y));

        // Shoot at player
        const currentTime = Date.now();
        if (currentTime - enemy.lastShot > enemy.shootDelay) {
            // Aim at player
            const angleToPlayer = Math.atan2(player.y - enemy.y, player.x - enemy.x);
            enemy.direction = angleToPlayer;
            shootBullet(enemy, true);
            enemy.lastShot = currentTime;
        }

        // Check collision with obstacles
        for (const obstacle of game.obstacles) {
            if (checkCollision(enemy, obstacle)) {
                // Bounce off
                enemy.targetX = Math.random() * canvas.width;
                enemy.targetY = Math.random() * (canvas.height / 2);
            }
        }
    }
}

function updateBullets() {
    // Player bullets
    for (let i = game.bullets.length - 1; i >= 0; i--) {
        const bullet = game.bullets[i];
        bullet.x += Math.cos(bullet.direction) * bullet.speed;
        bullet.y += Math.sin(bullet.direction) * bullet.speed;

        // Remove if out of bounds
        if (bullet.x < 0 || bullet.x > canvas.width || bullet.y < 0 || bullet.y > canvas.height) {
            game.bullets.splice(i, 1);
            continue;
        }

        // Check collision with enemies
        let hit = false;
        for (let j = game.enemies.length - 1; j >= 0; j--) {
            const enemy = game.enemies[j];
            const dx = bullet.x - enemy.x;
            const dy = bullet.y - enemy.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < bullet.radius + enemy.width / 2) {
                enemy.health--;
                if (enemy.health <= 0) {
                    game.enemies.splice(j, 1);
                    game.score += 100 * game.level;
                    // Chance to spawn power-up
                    if (Math.random() < settings.powerUpChance) {
                        spawnPowerUp(enemy.x, enemy.y);
                    }
                }
                game.bullets.splice(i, 1);
                hit = true;
                updateUI();
                break;
            }
        }

        if (hit) continue;

        // Check collision with obstacles
        for (const obstacle of game.obstacles) {
            if (bullet.x > obstacle.x && bullet.x < obstacle.x + obstacle.width &&
                bullet.y > obstacle.y && bullet.y < obstacle.y + obstacle.height) {
                game.bullets.splice(i, 1);
                break;
            }
        }
    }

    // Enemy bullets
    for (let i = game.enemyBullets.length - 1; i >= 0; i--) {
        const bullet = game.enemyBullets[i];
        bullet.x += Math.cos(bullet.direction) * bullet.speed;
        bullet.y += Math.sin(bullet.direction) * bullet.speed;

        // Remove if out of bounds
        if (bullet.x < 0 || bullet.x > canvas.width || bullet.y < 0 || bullet.y > canvas.height) {
            game.enemyBullets.splice(i, 1);
            continue;
        }

        // Check collision with player
        if (!player.invulnerable) {
            const dx = bullet.x - player.x;
            const dy = bullet.y - player.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < bullet.radius + player.width / 2) {
                game.playerHealth -= 10;
                player.invulnerable = true;
                player.invulnerableTime = 1000; // 1 second
                game.enemyBullets.splice(i, 1);
                updateUI();

                if (game.playerHealth <= 0) {
                    gameOver();
                }
                continue;
            }
        }

        // Check collision with obstacles
        for (const obstacle of game.obstacles) {
            if (bullet.x > obstacle.x && bullet.x < obstacle.x + obstacle.width &&
                bullet.y > obstacle.y && bullet.y < obstacle.y + obstacle.height) {
                game.enemyBullets.splice(i, 1);
                break;
            }
        }
    }
}

function spawnPowerUp(x, y) {
    const types = ['health', 'ammo', 'shield'];
    const type = types[Math.floor(Math.random() * types.length)];

    const colors = {
        health: '#ff6b6b',
        ammo: '#4ecdc4',
        shield: '#45b7d1'
    };

    game.powerUps.push({
        x: x,
        y: y,
        radius: 15,
        type: type,
        color: colors[type]
    });
}

function updatePowerUps() {
    for (let i = game.powerUps.length - 1; i >= 0; i--) {
        const powerUp = game.powerUps[i];

        // Check collision with player
        const dx = powerUp.x - player.x;
        const dy = powerUp.y - player.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < powerUp.radius + player.width / 2) {
            applyPowerUp(powerUp.type);
            game.powerUps.splice(i, 1);
        }
    }
}

function applyPowerUp(type) {
    switch (type) {
        case 'health':
            game.playerHealth = Math.min(100, game.playerHealth + 30);
            break;
        case 'ammo':
            game.ammo += 20;
            break;
        case 'shield':
            player.invulnerable = true;
            player.invulnerableTime = 3000; // 3 seconds
            break;
    }
    updateUI();
}

function checkCollision(rect1, rect2) {
    return rect1.x < rect2.x + rect2.width &&
           rect1.x + rect1.width > rect2.x &&
           rect1.y < rect2.y + rect2.height &&
           rect1.y + rect1.height > rect2.y;
}

function gameOver() {
    game.running = false;
    finalScoreEl.textContent = `Your score: ${game.score}`;
    finalLevelEl.textContent = `You reached level: ${game.level}`;
    gameOverModal.style.display = 'flex';
}

function levelComplete() {
    game.running = false;
    completedLevelEl.textContent = game.level;
    levelCompleteModal.style.display = 'flex';
}

// Game loop
function gameLoop(timestamp) {
    if (!game.lastTime) game.lastTime = timestamp;
    const deltaTime = timestamp - game.lastTime;
    game.lastTime = timestamp;

    if (game.running && !game.paused) {
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw background grid
        drawGrid();

        // Draw obstacles
        game.obstacles.forEach(drawObstacle);

        // Update and draw game objects
        updatePlayer(deltaTime);
        updateEnemies(deltaTime);
        updateBullets();
        updatePowerUps();

        // Draw everything
        drawTank(player, true);
        game.enemies.forEach(enemy => drawTank(enemy));
        game.bullets.forEach(drawBullet);
        game.enemyBullets.forEach(drawBullet);
        game.powerUps.forEach(drawPowerUp);

        // Check level completion
        if (game.enemies.length === 0) {
            levelComplete();
        }

        // Draw HUD
        drawHUD();
    }

    requestAnimationFrame(gameLoop);
}

function drawGrid() {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;

    // Vertical lines
    for (let x = 0; x < canvas.width; x += 50) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
    }

    // Horizontal lines
    for (let y = 0; y < canvas.height; y += 50) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
    }
}

function drawHUD() {
    // Mini-map
    const miniMapSize = 100;
    const miniMapX = canvas.width - miniMapSize - 10;
    const miniMapY = 10;

    // Background
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(miniMapX, miniMapY, miniMapSize, miniMapSize);
    ctx.strokeStyle = '#00d2ff';
    ctx.strokeRect(miniMapX, miniMapY, miniMapSize, miniMapSize);

    // Draw player on mini-map
    const playerMapX = miniMapX + (player.x / canvas.width) * miniMapSize;
    const playerMapY = miniMapY + (player.y / canvas.height) * miniMapSize;
    ctx.fillStyle = '#00d2ff';
    ctx.beginPath();
    ctx.arc(playerMapX, playerMapY, 3, 0, Math.PI * 2);
    ctx.fill();

    // Draw enemies on mini-map
    ctx.fillStyle = '#ff4757';
    game.enemies.forEach(enemy => {
        const enemyMapX = miniMapX + (enemy.x / canvas.width) * miniMapSize;
        const enemyMapY = miniMapY + (enemy.y / canvas.height) * miniMapSize;
        ctx.beginPath();
        ctx.arc(enemyMapX, enemyMapY, 2, 0, Math.PI * 2);
        ctx.fill();
    });
}

// Sound functions (placeholder)
function playShootSound() {
    // In a real game, you would play an actual sound file
    console.log('Bang!');
}

// Event listeners
startBtn.addEventListener('click', () => {
    if (!game.running) {
        init();
        game.running = true;
        game.paused = false;
        spawnEnemies();
        startBtn.innerHTML = '<i class="fas fa-play"></i> Restart Game';
    } else {
        init();
        spawnEnemies();
    }
});

pauseBtn.addEventListener('click', () => {
    if (game.running) {
        game.paused = !game.paused;
        pauseBtn.innerHTML = game.paused ?
            '<i class="fas fa-play"></i> Resume' :
            '<i class="fas fa-pause"></i> Pause';
    }
});

restartBtn.addEventListener('click', () => {
    init();
    if (game.running) {
        spawnEnemies();
    }
});

soundBtn.addEventListener('click', () => {
    game.sound = !game.sound;
    soundBtn.innerHTML = game.sound ?
        '<i class="fas fa-volume-up"></i> Sound On' :
        '<i class="fas fa-volume-mute"></i> Sound Off';
});

difficultySelect.addEventListener('change', () => {
    game.difficulty = difficultySelect.value;
    if (game.running) {
        // Update current enemies
        const settings = difficultySettings[game.difficulty];
        game.enemies.forEach(enemy => {
            enemy.speed = settings.enemySpeed;
            enemy.health = settings.enemyHealth;
            enemy.shootDelay = settings.enemyShootDelay;
        });
    }
});

playAgainBtn.addEventListener('click', () => {
    init();
    game.running = true;
    spawnEnemies();
    hideModals();
});

nextLevelBtn.addEventListener('click', () => {
    game.level++;
    game.running = true;
    spawnEnemies();
    hideModals();
    updateUI();
});

fullscreenBtn.addEventListener('click', () => {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {
            console.log(`Error attempting to enable fullscreen: ${err.message}`);
        });
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        }
    }
});

helpBtn.addEventListener('click', () => {
    alert('Tank Battle Game\n\nControls:\nWASD or Arrow Keys - Move\nSpacebar - Shoot\nP - Pause/Resume\nR - Restart\n\nDestroy all enemy tanks to advance levels. Avoid enemy bullets and collect power-ups!');
});

// Keyboard controls
window.addEventListener('keydown', (e) => {
    game.keys[e.key] = true;

    // P key toggles pause
    if (e.key === 'p' || e.key === 'P') {
        if (game.running) {
            game.paused = !game.paused;
            pauseBtn.innerHTML = game.paused ?
                '<i class="fas fa-play"></i> Resume' :
                '<i class="fas fa-pause"></i> Pause';
        }
    }

    // R key restarts
    if (e.key === 'r' || e.key === 'R') {
        init();
        if (game.running) {
            spawnEnemies();
        }
    }
});

window.addEventListener('keyup', (e) => {
    game.keys[e.key] = false;
});

// Mouse controls for turret direction (optional)
canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    player.direction = Math.atan2(mouseY - player.y, mouseX - player.x);
});

// Initialize and start game loop
init();
gameLoop(0);

// Update UI initially
updateUI();
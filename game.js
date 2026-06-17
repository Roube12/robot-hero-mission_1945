// 2D Vertical Scrolling Shooter Engine for Robot Hero Mission: The 5D Jobs Challenge

const LEARNING_CARDS = {
    1: [ // Stage 1: Dull Jobs
        "\"Dull\" jobs are repetitive, monotonous, and predictable tasks. Performing these tasks daily causes mental fatigue and reduced attention in humans.",
        "Examples of Dull jobs include assembly line packing, mail sorting, data entry, and warehouse picking.",
        "In humans, monotonous tasks often lead to repetitive strain injuries (RSI) and a higher rate of operational errors due to loss of focus.",
        "Example Robot: Amazon's Sparrow robotic arm. It uses AI and computer vision to handle millions of individual products.",
        "Sparrow automates repetitive item sorting in fulfillment centers, picking up items of varying shapes and packaging them safely."
    ],
    2: [ // Stage 2: Dirty Jobs
        "Dirty jobs occur in unsanitary, messy, or contaminated environments that are socially undesirable or hazardous for human health.",
        "Examples of Dirty jobs include sewage pipe inspection, crop harvesting, waste sorting, and industrial spray painting.",
        "These jobs expose humans to toxic chemicals, biohazards, infectious bacteria, and extremely unpleasant working conditions.",
        "Robots can perform Dirty tasks tirelessly and without concern for contamination, foul odors, or long-term health risks.",
        "Example Robot: Lely Discovery autonomous manure-cleaning robot. It navigates dairy barns to scrape manure, keeping cow hooves and stalls hygienic."
    ],
    3: [ // Stage 3: Dangerous Jobs
        "Dangerous jobs are activities that place human life, safety, and health at immediate or extreme risk.",
        "Examples of Dangerous jobs include bomb disposal, mining, active volcano exploration, disaster response, and nuclear plant maintenance.",
        "In these environments, humans face physical hazards like radiation, extreme temperatures, toxic gas leaks, and collapsing structures.",
        "Example Robot: Spot by Boston Dynamics. This quadruped robot traverses rugged, unsafe terrains to inspect facilities remotely.",
        "Spot is deployed to inspect nuclear sites (like Chernobyl) to measure radiation and map structural damage, keeping engineers at a safe distance."
    ],
    4: [ // Stage 4: Difficult Jobs
        "Difficult jobs require exceptional precision, extreme dexterity, or physical endurance that push human biological limits.",
        "Examples of Difficult jobs include micro-soldering, high-precision assembly, heavy cargo lifting, and complex surgical procedures.",
        "Human limitations in these tasks include muscle fatigue, natural hand tremors, and physical strain from maintaining static postures.",
        "Example Robot: da Vinci 5 Surgical System. It translates a surgeon's hand movements into micro-movements inside a patient's body.",
        "The da Vinci system filters out hand tremors, provides high-definition 3D visualization, and enables highly precise, minimally invasive surgeries."
    ],
    5: [ // Stage 5: Dear Jobs
        "\"Dear\" jobs are operations that are extremely costly in terms of time, financial resources, or specialized human expertise.",
        "Examples of Dear jobs include deep-sea inspection, satellite maintenance in space, and large-scale environmental monitoring.",
        "Human operations in these environments require expensive life-support systems, heavy transport logistics, and high liability insurance.",
        "Example Robot: Saab Seaeye Sabertooth. This hybrid autonomous underwater vehicle (AUV) operates at extreme ocean depths.",
        "The Sabertooth inspects subsea cables and oil pipelines autonomously, eliminating the need for expensive crewed surface ships."
    ]
};

class Player {
    constructor() {
        this.width = 46;
        this.height = 46;
        this.x = 489; // Centered on a 1024 wide canvas
        this.y = 480;
        this.baseSpeed = 5.5;
        
        // Upgradable Stats (Max defaults)
        this.maxHealth = 100;
        this.health = 100;
        
        // Shield
        this.shieldHits = 0;
        this.maxShieldHits = 3;
        
        // Firing state
        this.shootCooldown = 0;
        this.activeWeaponUpgrade = 'single'; // 'single', 'double', 'triple'
        this.weaponUpgradeTimer = 0;
        this.rapidFireTimer = 0;

        // Invulnerability
        this.invulnerable = false;
        this.invulnTimer = 0;
        
        // Sprite animation frames
        this.thrusterAnim = 0;
    }

    reset() {
        this.x = 489;
        this.y = 480;
        this.health = this.maxHealth;
        this.shieldHits = 0;
        this.shootCooldown = 0;
        this.activeWeaponUpgrade = 'single';
        this.weaponUpgradeTimer = 0;
        this.rapidFireTimer = 0;
        this.invulnerable = false;
        this.invulnTimer = 0;
        this.thrusterAnim = 0;
    }

    update(upgrades, keys, canvasWidth, canvasHeight) {
        // Apply permanent upgrades
        this.maxHealth = 100 + (upgrades.health * 25);
        if (this.health > this.maxHealth) this.health = this.maxHealth;

        let speed = this.baseSpeed + (upgrades.speed * 1.2);
        
        // Keyboard controls
        if (keys['ArrowLeft'] || keys['a'] || keys['A']) this.x -= speed;
        if (keys['ArrowRight'] || keys['d'] || keys['D']) this.x += speed;
        if (keys['ArrowUp'] || keys['w'] || keys['W']) this.y -= speed;
        if (keys['ArrowDown'] || keys['s'] || keys['S']) this.y += speed;

        // Boundary constraint
        if (this.x < 0) this.x = 0;
        if (this.x > canvasWidth - this.width) this.x = canvasWidth - this.width;
        if (this.y < 80) this.y = 80;
        if (this.y > canvasHeight - this.height) this.y = canvasHeight - this.height;

        // Invuln timer
        if (this.invulnerable) {
            this.invulnTimer -= 16.67;
            if (this.invulnTimer <= 0) this.invulnerable = false;
        }

        // Weapon temporary timers
        if (this.weaponUpgradeTimer > 0) {
            this.weaponUpgradeTimer -= 16.67;
            if (this.weaponUpgradeTimer <= 0) {
                this.activeWeaponUpgrade = 'single';
            }
        }
        if (this.rapidFireTimer > 0) {
            this.rapidFireTimer -= 16.67;
        }

        // Fire weapons automatically
        if (this.shootCooldown > 0) {
            this.shootCooldown -= 16.67;
        } else {
            this.fireBullet();
        }

        // Thruster animation
        this.thrusterAnim = (this.thrusterAnim + 0.25) % 3;
    }

    fireBullet() {
        const weaponTier = this.activeWeaponUpgrade;
        let cooldown = this.rapidFireTimer > 0 ? 120 : 220; // faster fire rate
        this.shootCooldown = cooldown;

        if (window.sounds) window.sounds.playShoot();

        const bulletSpeed = -10;
        const bY = this.y - 10;
        
        // Determine starting weapon tier from permanent upgrades if higher than default
        let actualWeapon = weaponTier;
        if (actualWeapon === 'single') {
            if (gameEngine.upgrades.weapon >= 2) actualWeapon = 'triple';
            else if (gameEngine.upgrades.weapon >= 1) actualWeapon = 'double';
        }

        if (actualWeapon === 'double') {
            gameEngine.bullets.push({ x: this.x + 8, y: bY, vx: 0, vy: bulletSpeed, width: 6, height: 16 });
            gameEngine.bullets.push({ x: this.x + this.width - 14, y: bY, vx: 0, vy: bulletSpeed, width: 6, height: 16 });
        } else if (actualWeapon === 'triple') {
            gameEngine.bullets.push({ x: this.x + this.width / 2 - 3, y: bY, vx: 0, vy: bulletSpeed, width: 6, height: 16 });
            gameEngine.bullets.push({ x: this.x + 4, y: bY, vx: -2.5, vy: bulletSpeed, width: 6, height: 16, angle: -0.15 });
            gameEngine.bullets.push({ x: this.x + this.width - 10, y: bY, vx: 2.5, vy: bulletSpeed, width: 6, height: 16, angle: 0.15 });
        } else {
            // Single shot
            gameEngine.bullets.push({ x: this.x + this.width / 2 - 3, y: bY, vx: 0, vy: bulletSpeed, width: 6, height: 16 });
        }
    }

    damage(amount) {
        if (this.invulnerable) return;

        // Apply shield absorption
        if (this.shieldHits > 0) {
            this.shieldHits--;
            this.invulnerable = true;
            this.invulnTimer = 800; // 0.8s flash
            if (window.sounds) window.sounds.playDamage();
            return;
        }

        this.health -= amount;
        if (this.health < 0) this.health = 0;

        this.invulnerable = true;
        this.invulnTimer = 1500; // 1.5s flash

        if (window.sounds) window.sounds.playDamage();
        
        if (this.health <= 0) {
            gameEngine.triggerGameOver("Robot structural frame completely destroyed.");
        }
    }

    draw(ctx, upgrades) {
        ctx.save();

        // Invuln flash
        if (this.invulnerable && Math.floor(Date.now() / 80) % 2 === 0) {
            ctx.globalAlpha = 0.3;
        }

        const px = this.x;
        const py = this.y;
        const w = this.width;
        const h = this.height;

        // Draw Player Ship (Sci-fi Robot Hero)
        // Thruster exhaust flame
        ctx.fillStyle = this.rapidFireTimer > 0 ? '#38bdf8' : '#f97316';
        ctx.beginPath();
        const flameH = 15 + Math.sin(this.thrusterAnim) * 8 + (upgrades.speed * 4);
        ctx.moveTo(px + w/2 - 8, py + h);
        ctx.lineTo(px + w/2, py + h + flameH);
        ctx.lineTo(px + w/2 + 8, py + h);
        ctx.closePath();
        ctx.fill();

        // Robot Body Color - Silver/Grey, Gold if Appearance upgrade is unlocked
        let bodyColor = '#94a3b8'; // standard metallic
        let accentColor = '#38bdf8'; // neon blue
        
        if (upgrades.appearance >= 1) {
            bodyColor = '#d97706'; // rich golden chassis
            accentColor = '#fef08a'; // bright neon yellow/gold
        }

        // Draw Wings/Cannons
        ctx.fillStyle = '#475569';
        ctx.fillRect(px + 2, py + 16, 8, 20); // Left arm
        ctx.fillRect(px + w - 10, py + 16, 8, 20); // Right arm
        
        // Cannon tip muzzle glow
        ctx.fillStyle = accentColor;
        ctx.fillRect(px + 4, py + 10, 4, 6);
        ctx.fillRect(px + w - 8, py + 10, 4, 6);

        // Core Chassis
        ctx.fillStyle = bodyColor;
        ctx.beginPath();
        ctx.moveTo(px + 10, py + 40);
        ctx.lineTo(px + 10, py + 12);
        ctx.lineTo(px + w/2, py);
        ctx.lineTo(px + w - 10, py + 12);
        ctx.lineTo(px + w - 10, py + 40);
        ctx.closePath();
        ctx.fill();

        // Neon Cockpit Visor / Eye
        ctx.fillStyle = accentColor;
        ctx.fillRect(px + w/2 - 10, py + 12, 20, 5);

        // Chest Reactor Core - green glow (Upgradable Health Visual indicator)
        ctx.fillStyle = upgrades.health >= 1 ? '#10b981' : '#f43f5e';
        ctx.beginPath();
        ctx.arc(px + w/2, py + 26, 5, 0, Math.PI * 2);
        ctx.fill();

        // Draw Shield bubble if active
        if (this.shieldHits > 0) {
            ctx.strokeStyle = 'rgba(56, 189, 248, 0.7)';
            ctx.lineWidth = 3;
            ctx.shadowColor = '#38bdf8';
            ctx.shadowBlur = 10;
            ctx.fillStyle = 'rgba(56, 189, 248, 0.12)';
            ctx.beginPath();
            ctx.arc(px + w/2, py + h/2, 36, 0, Math.PI * 2);
            ctx.stroke();
            ctx.fill();
        }

        ctx.restore();
    }
}

class Boss {
    constructor(type, isFinal, canvasWidth) {
        this.type = type;
        this.isFinal = isFinal;
        this.width = isFinal ? 140 : 80;
        this.height = isFinal ? 110 : 70;
        this.x = canvasWidth / 2 - this.width / 2;
        this.y = -this.height - 20; // start off-screen
        this.targetY = 100;
        this.state = 'entering'; // 'entering', 'active', 'defeated'
        this.vx = 2.2;
        this.shootCooldown = 0;
        this.maxHealth = isFinal ? 600 : 250;
        this.health = this.maxHealth;
        this.attackTimer = 0;
        this.attackPhase = 0;
    }

    update(player, canvasWidth, canvasHeight) {
        if (this.state === 'entering') {
            this.y += 1.5;
            if (this.y >= this.targetY) {
                this.state = 'active';
            }
            return;
        }

        if (this.state === 'defeated') {
            this.y += 0.8;
            return;
        }

        // Horizontal movement pattern
        this.x += this.vx;
        if (this.x <= 20 || this.x >= canvasWidth - this.width - 20) {
            this.vx *= -1;
        }

        // Attack intervals
        if (this.shootCooldown > 0) {
            this.shootCooldown -= 16.67;
        } else {
            this.executeAttack(player);
        }

        // Phase updates based on health
        this.attackTimer += 16.67;
        if (this.attackTimer > 5000) {
            this.attackTimer = 0;
            this.attackPhase = (this.attackPhase + 1) % 3;
        }
    }

    executeAttack(player) {
        const now = Date.now();
        const bSpeed = 4.5;
        const bY = this.y + this.height - 10;
        const bX = this.x + this.width / 2;

        if (this.isFinal) {
            this.shootCooldown = 1200; // time between boss attack releases
            
            // Final Boss Stage attacks
            if (this.type === 1) { // Factory Mega Bot
                // Circular spreads and helper drone spawns
                for (let a = 0; a < 8; a++) {
                    const angle = (Math.PI * 2 / 8) * a;
                    gameEngine.enemyBullets.push({
                        x: bX, y: bY,
                        vx: Math.cos(angle) * bSpeed,
                        vy: Math.sin(angle) * bSpeed,
                        width: 8, height: 8, color: '#ef4444'
                    });
                }
                // Spawn drone helpers
                if (Math.random() < 0.4 && gameEngine.enemies.length < 5) {
                    gameEngine.spawnMiniDrone(this.x + Math.random() * this.width, this.y + this.height);
                }
            }
            else if (this.type === 2) { // Toxic Waste Titan
                // Sludge drops that split
                gameEngine.enemyBullets.push({
                    x: bX, y: bY,
                    vx: (player.x + 20 - bX) / 80,
                    vy: bSpeed * 1.1,
                    width: 14, height: 14,
                    color: '#10b981',
                    isToxic: true
                });
            }
            else if (this.type === 3) { // Volcanic Destroyer
                // Fireballs and indicator volcanic columns
                for (let d = -2; d <= 2; d++) {
                    gameEngine.enemyBullets.push({
                        x: bX, y: bY,
                        vx: d * 1.5,
                        vy: bSpeed * 0.9,
                        width: 10, height: 10, color: '#f97316'
                    });
                }
                // Trigger rising lava warning column
                gameEngine.triggerLavaFountain(player.x + player.width/2);
            }
            else if (this.type === 4) { // Cyber Surgeon X
                // Precision fast laser lines
                gameEngine.enemyBullets.push({
                    x: bX - 30, y: bY, vx: 0, vy: bSpeed * 1.8, width: 4, height: 26, color: '#a855f7'
                });
                gameEngine.enemyBullets.push({
                    x: bX + 30, y: bY, vx: 0, vy: bSpeed * 1.8, width: 4, height: 26, color: '#a855f7'
                });
                // Launch descending saw blade obstacle
                if (Math.random() < 0.3) {
                    gameEngine.enemies.push({
                        x: Math.random() * (1024 - 50), y: -50,
                        vx: (Math.random() - 0.5) * 3, vy: 3,
                        width: 46, height: 46, hp: 99999, points: 0,
                        color: '#a855f7', isSaw: true
                    });
                }
            }
            else if (this.type === 5) { // Deep Sea Leviathan
                // Torpedo rockets that follow player X
                gameEngine.enemyBullets.push({
                    x: bX, y: bY, vx: 0, vy: 3, width: 12, height: 20, color: '#38bdf8', isTorpedo: true
                });
                // Burst rings
                for (let a = 0; a < 6; a++) {
                    const angle = (Math.PI / 3) * a + (Math.random() * 0.2);
                    gameEngine.enemyBullets.push({
                        x: bX, y: bY,
                        vx: Math.cos(angle) * 3.5,
                        vy: Math.sin(angle) * 3.5,
                        width: 8, height: 8, color: '#0ea5e9'
                    });
                }
            }
        } else {
            // Mid-stage Mini Bosses: simpler attacks
            this.shootCooldown = 1500;
            const diffX = (player.x + 20) - bX;
            const dist = Math.sqrt(diffX*diffX + 350*350);
            
            // Aimed bullet + spread
            gameEngine.enemyBullets.push({
                x: bX - 15, y: bY,
                vx: (diffX / dist) * bSpeed,
                vy: 4,
                width: 8, height: 8, color: '#f59e0b'
            });
            gameEngine.enemyBullets.push({
                x: bX + 15, y: bY,
                vx: (diffX / dist) * bSpeed,
                vy: 4,
                width: 8, height: 8, color: '#f59e0b'
            });
        }
    }

    damage(amount) {
        this.health -= amount;
        if (this.health < 0) this.health = 0;

        if (window.sounds) window.sounds.playDamage();

        if (this.health <= 0 && this.state === 'active') {
            this.state = 'defeated';
            gameEngine.onBossDefeated(this);
        }
    }

    draw(ctx) {
        const bx = this.x;
        const by = this.y;
        const w = this.width;
        const h = this.height;

        ctx.save();

        // Boss Outer styling
        let color = '#ef4444';
        let bossName = "Enemy Robot";
        switch (this.type) {
            case 1: color = '#64748b'; bossName = this.isFinal ? "Factory Mega Bot" : "Factory Mini-Bot"; break;
            case 2: color = '#10b981'; bossName = this.isFinal ? "Toxic Waste Titan" : "Toxic Slime Bot"; break;
            case 3: color = '#f97316'; bossName = this.isFinal ? "Volcanic Destroyer" : "Lava Golem Mech"; break;
            case 4: color = '#a855f7'; bossName = this.isFinal ? "Cyber Surgeon X" : "Surgical Laser Core"; break;
            case 5: color = '#38bdf8'; bossName = this.isFinal ? "Deep Sea Leviathan" : "Subsea Sentry"; break;
        }

        // Draw mechanical heavy boss plate
        ctx.fillStyle = color;
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + w, by);
        ctx.lineTo(bx + w - 20, by + h);
        ctx.lineTo(bx + 20, by + h);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Eye visor glow
        ctx.fillStyle = this.state === 'defeated' ? '#475569' : '#fff';
        ctx.fillRect(bx + w/2 - 25, by + h/3, 50, 8);

        // Blinking red beacon
        if (this.state === 'active' && Math.floor(Date.now() / 250) % 2 === 0) {
            ctx.fillStyle = '#ef4444';
            ctx.beginPath();
            ctx.arc(bx + w/2, by + 12, 6, 0, Math.PI * 2);
            ctx.fill();
        }

        // Draw Health Bar above Boss
        if (this.state === 'active') {
            const barW = w + 40;
            const barH = 6;
            const barX = bx - 20;
            const barY = by - 15;
            
            // shadow border
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(barX - 2, barY - 2, barW + 4, barH + 4);
            
            // filled health
            const healthRatio = this.health / this.maxHealth;
            ctx.fillStyle = color;
            ctx.fillRect(barX, barY, barW * healthRatio, barH);

            // Boss Name Tag
            ctx.fillStyle = '#fff';
            ctx.font = 'bold 10px Outfit, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(bossName, bx + w/2, by - 22);
        }

        ctx.restore();
    }
}

const gameEngine = {
    canvas: null,
    ctx: null,
    gameState: 'menu', // 'menu', 'level_select', 'playing', 'paused', 'game_over', 'victory'
    
    // Save-state data
    unlockedLevels: 1, // 1 to 5
    highScore: 0,
    totalCoins: 0,
    upgrades: {
        weapon: 0,     // starts: 0=single, 1=double, 2=triple
        shield: 0,     // starts: 0=no start shield, 1=1 start shield, 2=2 shield, 3=3 shield
        health: 0,     // health additions: 0=100HP, 1=125HP, 2=150HP, 3=175HP
        speed: 0,      // speed level booster
        appearance: 0  // skin styles
    },

    // Current Session Stats
    activeLevelNum: 1,
    currentLevel: null,
    score: 0,
    coinsCollected: 0,
    progress: 0, // 0 to 100%
    isBossFight: false,
    activeBoss: null,
    smartBombsCount: 1,
    
    // Systems
    player: new Player(),
    bullets: [],
    enemyBullets: [],
    enemies: [],
    powerups: [],
    particles: [],
    bgElements: [],
    keys: {},
    isDragging: false,
    touchStartX: 0,
    touchStartY: 0,
    touchPlayerStartX: 0,
    touchPlayerStartY: 0,

    // Learning Cards Spawning Tracker
    spawnedCardIndices: {}, // level maps card indexes spawned
    activeFactNode: null, // current fact text shown in popup

    init(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');

        // Load saved state
        this.loadProgress();

        // Set up Event Listeners
        window.addEventListener('keydown', (e) => {
            if (this.gameState === 'playing') {
                this.keys[e.key] = true;
                if (e.key === ' ' || e.key === 'Spacebar') {
                    e.preventDefault();
                    this.triggerSmartBomb();
                }
            }
        });
        window.addEventListener('keyup', (e) => {
            this.keys[e.key] = false;
        });

        // Touch delta drag movement
        this.canvas.addEventListener('touchstart', (e) => {
            if (this.gameState !== 'playing') return;
            e.preventDefault();
            const touch = e.touches[0];
            const rect = this.canvas.getBoundingClientRect();
            const x = (touch.clientX - rect.left) * (this.canvas.width / rect.width);
            const y = (touch.clientY - rect.top) * (this.canvas.height / rect.height);
            this.touchStartX = x;
            this.touchStartY = y;
            this.touchPlayerStartX = this.player.x;
            this.touchPlayerStartY = this.player.y;
            this.isDragging = true;
        }, { passive: false });

        this.canvas.addEventListener('touchmove', (e) => {
            if (this.gameState !== 'playing' || !this.isDragging) return;
            e.preventDefault();
            const touch = e.touches[0];
            const rect = this.canvas.getBoundingClientRect();
            const x = (touch.clientX - rect.left) * (this.canvas.width / rect.width);
            const y = (touch.clientY - rect.top) * (this.canvas.height / rect.height);
            
            const dx = x - this.touchStartX;
            const dy = y - this.touchStartY;
            
            this.player.x = this.touchPlayerStartX + dx;
            this.player.y = this.touchPlayerStartY + dy;
            
            // Constrain
            if (this.player.x < 0) this.player.x = 0;
            if (this.player.x > this.canvas.width - this.player.width) this.player.x = this.canvas.width - this.player.width;
            if (this.player.y < 80) this.player.y = 80;
            if (this.player.y > this.canvas.height - this.player.height) this.player.y = this.canvas.height - this.player.height;
        }, { passive: false });

        this.canvas.addEventListener('touchend', () => {
            this.isDragging = false;
        });

        // Mouse delta drag
        this.canvas.addEventListener('mousedown', (e) => {
            if (this.gameState !== 'playing') return;
            const rect = this.canvas.getBoundingClientRect();
            const x = (e.clientX - rect.left) * (this.canvas.width / rect.width);
            const y = (e.clientY - rect.top) * (this.canvas.height / rect.height);
            this.touchStartX = x;
            this.touchStartY = y;
            this.touchPlayerStartX = this.player.x;
            this.touchPlayerStartY = this.player.y;
            this.isDragging = true;
        });

        this.canvas.addEventListener('mousemove', (e) => {
            if (this.gameState !== 'playing' || !this.isDragging) return;
            const rect = this.canvas.getBoundingClientRect();
            const x = (e.clientX - rect.left) * (this.canvas.width / rect.width);
            const y = (e.clientY - rect.top) * (this.canvas.height / rect.height);
            
            const dx = x - this.touchStartX;
            const dy = y - this.touchStartY;
            
            this.player.x = this.touchPlayerStartX + dx;
            this.player.y = this.touchPlayerStartY + dy;

            // Constrain
            if (this.player.x < 0) this.player.x = 0;
            if (this.player.x > this.canvas.width - this.player.width) this.player.x = this.canvas.width - this.player.width;
            if (this.player.y < 80) this.player.y = 80;
            if (this.player.y > this.canvas.height - this.player.height) this.player.y = this.canvas.height - this.player.height;
        });

        window.addEventListener('mouseup', () => {
            this.isDragging = false;
        });

        // Build Starfield / background elements
        this.generateStaticBG();

        // Start Loop
        this.updateMenuHUD();
        this.loop();
    },

    generateStaticBG() {
        this.bgElements = [];
        // Populate standard background stars
        for (let i = 0; i < 40; i++) {
            this.bgElements.push({
                x: Math.random() * 1024,
                y: Math.random() * 580,
                speed: 0.5 + Math.random() * 2,
                size: 1 + Math.random() * 3,
                opacity: 0.3 + Math.random() * 0.7
            });
        }
    },

    selectLevel(levelNum) {
        if (levelNum > this.unlockedLevels) {
            alert("This Sector is currently locked. Complete the prior mission first.");
            return;
        }
        if (window.sounds) {
            window.sounds.playClick();
            window.sounds.startBGM();
        }

        this.activeLevelNum = levelNum;
        this.score = 0;
        this.coinsCollected = 0;
        this.progress = 0;
        this.isBossFight = false;
        this.activeBoss = null;
        this.smartBombsCount = 1;
        this.spawnedCardIndices = {};
        this.cardsCollectedInStage = 0;
        
        this.player.reset();
        
        // Give starting shield hits if shield upgrade is unlocked
        this.player.shieldHits = this.upgrades.shield;

        this.bullets = [];
        this.enemyBullets = [];
        this.enemies = [];
        this.powerups = [];
        this.particles = [];
        
        // Hide screens, show game screen
        document.getElementById('level-select-screen').classList.add('hidden');
        document.getElementById('play-screen').classList.remove('hidden');
        
        // Update stage label
        const stageNames = ["", "Dull Factory", "Dirty Sewer", "Dangerous Volcano", "Difficult Surgery Lab", "Dear Deep Sea"];
        document.getElementById('hud-level-name').textContent = `Sector ${levelNum}: ${stageNames[levelNum]}`;
        
        // Reset HUD bar sizes
        this.updateGameplayHUD();

        this.gameState = 'playing';
    },

    refreshLevelSelect() {
        for (let i = 1; i <= 5; i++) {
            const card = document.getElementById(`card-l${i}`);
            if (card) {
                if (i <= this.unlockedLevels) {
                    card.classList.remove('locked');
                } else {
                    card.classList.add('locked');
                }
            }
        }
    },

    updateGameplayHUD() {
        document.getElementById('hud-score').textContent = String(this.score).padStart(5, '0');
        document.getElementById('hud-coins').textContent = this.coinsCollected;
        document.getElementById('hud-progress-fill').style.width = `${this.progress}%`;
        
        const hpPct = Math.max(0, (this.player.health / this.player.maxHealth) * 100);
        document.getElementById('hud-health-fill').style.width = `${hpPct}%`;

        const shieldPct = this.player.shieldHits > 0 ? (this.player.shieldHits / this.player.maxShieldHits) * 100 : 0;
        document.getElementById('hud-shield-fill').style.width = `${shieldPct}%`;

        // Smart bomb button status
        const sbBtn = document.getElementById('btn-smart-bomb');
        if (this.smartBombsCount > 0) {
            sbBtn.classList.remove('hidden');
            document.getElementById('smart-bomb-count').textContent = this.smartBombsCount;
        } else {
            sbBtn.classList.add('hidden');
        }
    },

    updateMenuHUD() {
        document.getElementById('menu-hud-score').textContent = this.highScore;
        document.getElementById('menu-hud-coins').textContent = this.totalCoins;
        document.getElementById('menu-hud-levels').textContent = `${this.unlockedLevels - 1}/5`;

        // dots
        for (let i = 1; i <= 5; i++) {
            const dot = document.getElementById(`dot-l${i}`);
            if (dot) {
                dot.className = "level-dot";
                if (i < this.unlockedLevels) {
                    dot.classList.add('completed');
                } else if (i === this.unlockedLevels) {
                    dot.classList.add('unlocked');
                }
            }
        }
    },

    pauseGame() {
        if (this.gameState !== 'playing') return;
        this.gameState = 'paused';
        if (window.sounds) window.sounds.playClick();
        document.getElementById('pause-modal').classList.remove('hidden');
    },

    resumeGame() {
        if (this.gameState !== 'paused') return;
        this.gameState = 'playing';
        if (window.sounds) window.sounds.playClick();
        document.getElementById('pause-modal').classList.add('hidden');
    },

    exitToMenu() {
        this.gameState = 'menu';
        if (window.sounds) {
            window.sounds.playClick();
            window.sounds.stopBGM();
        }
        
        // Hide overlays
        document.getElementById('pause-modal').classList.add('hidden');
        document.getElementById('game-over-modal').classList.add('hidden');
        document.getElementById('level-complete-modal').classList.add('hidden');
        document.getElementById('quiz-modal').classList.add('hidden');
        document.getElementById('play-screen').classList.add('hidden');
        document.getElementById('menu-screen').classList.remove('hidden');

        this.updateMenuHUD();
    },

    restartLevel() {
        document.getElementById('game-over-modal').classList.add('hidden');
        this.selectLevel(this.activeLevelNum);
    },

    triggerGameOver(reason) {
        this.gameState = 'game_over';
        if (window.sounds) {
            window.sounds.playExplosion();
            window.sounds.stopBGM();
        }
        
        // Spawn huge explosions around player
        for (let i = 0; i < 20; i++) {
            this.spawnExplosion(this.player.x + this.player.width/2 + (Math.random() - 0.5) * 40, this.player.y + this.player.height/2 + (Math.random() - 0.5) * 40);
        }

        document.getElementById('game-over-reason').innerHTML = `<strong>Cause:</strong> ${reason}<br><br>Sectors cleared: ${this.activeLevelNum - 1} of 5. Try reconstructing your core and adapt vector movements!`;
        document.getElementById('game-over-modal').classList.remove('hidden');
    },

    spawnMiniDrone(x, y) {
        this.enemies.push({
            x: x, y: y,
            vx: (Math.random() - 0.5) * 2.5,
            vy: 2.5,
            width: 32, height: 32,
            hp: 20, points: 25,
            color: '#ef4444',
            shootCooldown: Math.random() * 2000,
            isDrone: true
        });
    },

    triggerLavaFountain(playerX) {
        // Warning line at playerX
        this.particles.push({
            x: playerX, y: 0,
            vx: 0, vy: 0,
            life: 60, maxLife: 60,
            isLavaWarning: true
        });
    },

    triggerSmartBomb() {
        if (this.smartBombsCount <= 0 || this.gameState !== 'playing') return;
        this.smartBombsCount--;

        if (window.sounds) window.sounds.playExplosion();

        // Wipe all standard enemies and bullets
        let pointsGained = 0;
        this.enemies.forEach(e => {
            if (e.hp < 1000) { // Don't wipe bosses instantly
                pointsGained += e.points;
                // Spawn explosions
                this.spawnExplosion(e.x + e.width/2, e.y + e.height/2);
            } else {
                e.damage ? e.damage(150) : e.hp -= 150; // Damage boss heavily
            }
        });
        
        // Keep only boss entities in enemies list
        this.enemies = this.enemies.filter(e => e.hp >= 1000);

        // Clear all enemy bullets
        this.enemyBullets = [];

        this.score += pointsGained;

        // Big screen shockwave particle
        this.particles.push({
            x: 512, y: 290,
            vx: 0, vy: 0,
            life: 40, maxLife: 40,
            isSmartBombRing: true
        });

        this.updateGameplayHUD();
    },

    spawnExplosion(x, y, color = '#f97316') {
        const pColors = [color, '#ef4444', '#f59e0b', '#fff'];
        for (let i = 0; i < 15; i++) {
            const angle = Math.random() * Math.PI * 2;
            const spd = 1.5 + Math.random() * 4;
            this.particles.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * spd,
                vy: Math.sin(angle) * spd,
                life: 15 + Math.random() * 20,
                maxLife: 35,
                color: pColors[Math.floor(Math.random() * pColors.length)],
                size: 2 + Math.random() * 5
            });
        }
    },

    spawnScoreText(x, y, text, color = '#fbbf24') {
        this.particles.push({
            x: x, y: y,
            vx: 0, vy: -1.2,
            life: 35, maxLife: 35,
            color: color,
            text: text
        });
    },

    spawnPowerup(x, y) {
        const rand = Math.random();
        let type = 'coin';
        
        if (rand < 0.15) type = 'repair';
        else if (rand < 0.30) type = 'shield';
        else if (rand < 0.45) type = 'rapid';
        else if (rand < 0.60) type = 'double';
        else if (rand < 0.70) type = 'triple';
        else if (rand < 0.75) type = 'smart_bomb';
        else return; // 25% chance of nothing

        const icons = { repair: '❤️', shield: '🛡️', rapid: '⚡', double: '♊', triple: '参', smart_bomb: '💣' };
        
        this.powerups.push({
            x: x, y: y,
            vy: 2.0,
            width: 30, height: 30,
            type: type,
            icon: icons[type]
        });
    },

    triggerLearningCard(factIndex) {
        this.gameState = 'card_active';
        
        // Play scanner sound
        if (window.sounds) window.sounds.playCardReveal();

        const factText = LEARNING_CARDS[this.activeLevelNum][factIndex];
        
        document.getElementById('fact-modal-title').textContent = `Database Node ${factIndex + 1} of 5`;
        document.getElementById('fact-modal-text').innerHTML = `💡 ${factText}`;
        document.getElementById('fact-modal').classList.remove('hidden');
    },

    resumeFromLearningCard() {
        this.gameState = 'playing';
    },

    onBossDefeated(boss) {
        // Defeat explosions sequence
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                this.spawnExplosion(boss.x + Math.random() * boss.width, boss.y + Math.random() * boss.height);
                if (window.sounds) window.sounds.playExplosion();
            }, i * 120);
        }

        setTimeout(() => {
            if (boss.isFinal) {
                // Defeated final boss, start quiz
                this.gameState = 'quiz';
                if (window.sounds) window.sounds.stopBGM();
                
                // Show quiz modal
                window.quizEngine.startQuiz(this.activeLevelNum, (pointsGained, correctAnswers) => {
                    this.quizCompleted(pointsGained, correctAnswers);
                });
            } else {
                // Defeated mid-stage mini boss
                this.activeBoss = null;
                this.isBossFight = false;
                
                // Drop a massive coin chest and progress resumes!
                for (let i = 0; i < 15; i++) {
                    this.powerups.push({
                        x: boss.x + boss.width/2 + (Math.random() - 0.5) * 60,
                        y: boss.y + boss.height/2 + (Math.random() - 0.5) * 40,
                        vy: 1.5 + Math.random() * 2,
                        width: 20, height: 20,
                        type: 'coin'
                    });
                }
                
                this.spawnScoreText(boss.x + boss.width/2, boss.y, "MINI-BOSS SECURED! +250 PTS", '#fbbf24');
                this.score += 250;
                this.updateGameplayHUD();
            }
        }, 1800);
    },

    quizCompleted(pointsGained, correctAnswers) {
        // Save points
        this.score += pointsGained;
        
        // Show reward selector choices based on completed stage
        const completeModal = document.getElementById('level-complete-modal');
        const rewardsContainer = document.getElementById('rewards-options');
        
        document.getElementById('complete-modal-desc').innerHTML = `
            You completed the <strong>${this.getStageName(this.activeLevelNum)} Challenge</strong> and passed the exam with <strong>${correctAnswers} / 5</strong> correct answers!
            <br>Exam score: +${pointsGained} points.
        `;

        // Generate rewards
        rewardsContainer.innerHTML = '';
        
        // Reward 1: Weapon Upgrade (based on level)
        if (this.upgrades.weapon < 2) {
            rewardsContainer.innerHTML += `
                <div class="reward-card" onclick="gameEngine.selectRewardCard(this, 'weapon')">
                    <div class="reward-card-icon">🔫</div>
                    <div class="reward-card-details">
                        <div class="reward-card-name">Weapon Upgrade</div>
                        <div class="reward-card-desc">Equip Double/Triple Lasers.</div>
                    </div>
                </div>
            `;
        }

        // Reward 2: Shield upgrade
        if (this.upgrades.shield < 3) {
            rewardsContainer.innerHTML += `
                <div class="reward-card" onclick="gameEngine.selectRewardCard(this, 'shield')">
                    <div class="reward-card-icon">🛡️</div>
                    <div class="reward-card-details">
                        <div class="reward-card-name">Start Shield +1</div>
                        <div class="reward-card-desc">Absorb direct physical hits.</div>
                    </div>
                </div>
            `;
        }

        // Reward 3: Health upgrade
        if (this.upgrades.health < 3) {
            rewardsContainer.innerHTML += `
                <div class="reward-card" onclick="gameEngine.selectRewardCard(this, 'health')">
                    <div class="reward-card-icon">❤️</div>
                    <div class="reward-card-details">
                        <div class="reward-card-name">Max Nano-HP +25</div>
                        <div class="reward-card-desc">Extend player structural core.</div>
                    </div>
                </div>
            `;
        }

        // Reward 4: Speed upgrade
        if (this.upgrades.speed < 3) {
            rewardsContainer.innerHTML += `
                <div class="reward-card" onclick="gameEngine.selectRewardCard(this, 'speed')">
                    <div class="reward-card-icon">🚀</div>
                    <div class="reward-card-details">
                        <div class="reward-card-name">Thrusters +20%</div>
                        <div class="reward-card-desc">Enhance maneuver speed.</div>
                    </div>
                </div>
            `;
        }

        // Reward 5: Skin upgrade
        if (this.upgrades.appearance < 1) {
            rewardsContainer.innerHTML += `
                <div class="reward-card" onclick="gameEngine.selectRewardCard(this, 'appearance')">
                    <div class="reward-card-icon">🎨</div>
                    <div class="reward-card-details">
                        <div class="reward-card-name">Gold Armor Chassis</div>
                        <div class="reward-card-desc">Unlock customized gold hero skin.</div>
                    </div>
                </div>
            `;
        }

        // Set default selected
        setTimeout(() => {
            const cards = rewardsContainer.querySelectorAll('.reward-card');
            if (cards.length > 0) {
                cards[0].classList.add('selected');
                this.activeSelectedReward = cards[0].getAttribute('onclick').match(/'([^']+)'/)[1];
            } else {
                this.activeSelectedReward = 'none';
            }
        }, 50);

        completeModal.classList.remove('hidden');
        
        // Claim button
        document.getElementById('btn-claim-rewards').onclick = () => {
            this.claimRewardAndContinue();
        };
    },

    selectRewardCard(element, rewardType) {
        if (window.sounds) window.sounds.playClick();
        const cards = document.querySelectorAll('.reward-card');
        cards.forEach(c => c.classList.remove('selected'));
        element.classList.add('selected');
        this.activeSelectedReward = rewardType;
    },

    claimRewardAndContinue() {
        if (window.sounds) window.sounds.playClick();
        
        // Apply the upgrade
        if (this.activeSelectedReward && this.activeSelectedReward !== 'none') {
            this.upgrades[this.activeSelectedReward]++;
        }

        // Add coins
        this.totalCoins += this.coinsCollected;
        
        // Save score if higher
        if (this.score > this.highScore) {
            this.highScore = this.score;
        }

        // Unlock next sector
        if (this.activeLevelNum === this.unlockedLevels) {
            this.unlockedLevels = Math.min(6, this.unlockedLevels + 1);
        }

        // Save progress
        this.saveProgress();

        // Close complete modal
        document.getElementById('level-complete-modal').classList.add('hidden');

        // Check for Game Clear (beat all 5 levels)
        if (this.activeLevelNum === 5 && this.unlockedLevels >= 6) {
            this.triggerFinalVictory();
        } else {
            // Return to level selection
            document.getElementById('play-screen').classList.add('hidden');
            document.getElementById('level-select-screen').classList.remove('hidden');
            this.gameState = 'level_select';
            this.refreshLevelSelect();
        }
    },

    triggerFinalVictory() {
        this.gameState = 'victory';
        if (window.sounds) {
            window.sounds.playVictoryFanfare();
            window.sounds.stopBGM();
        }
        
        document.getElementById('victory-final-score').textContent = `${this.highScore} PTS`;
        
        // List upgrades active
        const ups = [];
        if (this.upgrades.weapon >= 1) ups.push("Heavy Blasters");
        if (this.upgrades.shield >= 1) ups.push("Active Shields");
        if (this.upgrades.health >= 1) ups.push("Heavy Nano-Core");
        if (this.upgrades.speed >= 1) ups.push("Vector Rockets");
        if (this.upgrades.appearance >= 1) ups.push("Gold Chassis");
        
        document.getElementById('victory-unlocked-upgrades').textContent = ups.length > 0 ? ups.join(", ") : "Basic Robot";

        document.getElementById('play-screen').classList.add('hidden');
        document.getElementById('victory-screen').classList.remove('hidden');
    },

    showUpgradesModal() {
        const checkUpg = (key, idRow, idStatus, maxVal = 3) => {
            const row = document.getElementById(idRow);
            const status = document.getElementById(idStatus);
            const val = this.upgrades[key];
            
            if (val > 0) {
                row.classList.add('active');
                status.textContent = val >= maxVal ? 'MAX TIER' : `TIER ${val}`;
            } else {
                row.classList.remove('active');
                status.textContent = 'Locked';
            }
        };

        checkUpg('weapon', 'row-upg-weapon', 'status-upg-weapon', 2);
        checkUpg('shield', 'row-upg-shield', 'status-upg-shield', 3);
        checkUpg('health', 'row-upg-health', 'status-upg-health', 3);
        checkUpg('speed', 'row-upg-speed', 'status-upg-speed', 3);
        checkUpg('appearance', 'row-upg-appearance', 'status-upg-appearance', 1);

        document.getElementById('upgrades-modal').classList.remove('hidden');
    },

    showLessonsReview() {
        const fillList = (listId, stageNum) => {
            const ul = document.getElementById(listId);
            ul.innerHTML = '';
            LEARNING_CARDS[stageNum].forEach(card => {
                ul.innerHTML += `<li>${card}</li>`;
            });
        };

        fillList('review-cards-dull', 1);
        fillList('review-cards-dirty', 2);
        fillList('review-cards-dangerous', 3);
        fillList('review-cards-difficult', 4);
        fillList('review-cards-dear', 5);

        document.getElementById('lessons-review-modal').classList.remove('hidden');
    },

    saveProgress() {
        const data = {
            unlockedLevels: this.unlockedLevels,
            highScore: this.highScore,
            totalCoins: this.totalCoins,
            upgrades: this.upgrades
        };
        localStorage.setItem('robot_hero_mission_save', JSON.stringify(data));
    },

    loadProgress() {
        const save = localStorage.getItem('robot_hero_mission_save');
        if (save) {
            try {
                const parsed = JSON.parse(save);
                this.unlockedLevels = parsed.unlockedLevels || 1;
                this.highScore = parsed.highScore || 0;
                this.totalCoins = parsed.totalCoins || 0;
                if (parsed.upgrades) this.upgrades = parsed.upgrades;
            } catch (e) {
                console.error("Save state corrupt:", e);
            }
        }
    },

    resetSaveProgress() {
        localStorage.removeItem('robot_hero_mission_save');
        this.unlockedLevels = 1;
        this.highScore = 0;
        this.totalCoins = 0;
        this.upgrades = { weapon: 0, shield: 0, health: 0, speed: 0, appearance: 0 };
        this.updateMenuHUD();
        alert("Progress reset successful.");
    },

    getStageName(num) {
        const names = ["", "Dull Factory", "Dirty Sewer", "Dangerous Volcano", "Difficult Surgery Lab", "Dear Deep Sea"];
        return names[num] || "";
    },

    // Background procedural scrolling
    drawParallaxBG() {
        const ctx = this.ctx;
        const width = this.canvas.width;
        const height = this.canvas.height;
        const lNum = this.activeLevelNum;

        // Base gradient background
        let bgGrad = ctx.createLinearGradient(0, 0, 0, height);
        
        if (lNum === 1) { // Dull Factory
            bgGrad.addColorStop(0, '#1e293b');
            bgGrad.addColorStop(1, '#0f172a');
        } else if (lNum === 2) { // Dirty Sewer
            bgGrad.addColorStop(0, '#062016');
            bgGrad.addColorStop(1, '#020e0a');
        } else if (lNum === 3) { // Volcano
            bgGrad.addColorStop(0, '#3f0c05');
            bgGrad.addColorStop(1, '#110301');
        } else if (lNum === 4) { // Surgery Lab
            bgGrad.addColorStop(0, '#0f172a');
            bgGrad.addColorStop(1, '#172554');
        } else if (lNum === 5) { // Deep Sea
            bgGrad.addColorStop(0, '#0c1d36');
            bgGrad.addColorStop(1, '#040b17');
        } else {
            bgGrad.addColorStop(0, '#0a0e17');
            bgGrad.addColorStop(1, '#000');
        }
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, width, height);

        // Update & Draw scrolling background features
        this.bgElements.forEach(star => {
            // Scroll down
            // In Level 5 Deep Sea, bubbles scroll UP instead of stars down!
            if (lNum === 5) {
                star.y -= star.speed * 0.75;
                if (star.y < -20) {
                    star.y = height + 20;
                    star.x = Math.random() * width;
                }
            } else {
                star.y += star.speed;
                if (star.y > height) {
                    star.y = 0;
                    star.x = Math.random() * width;
                }
            }

            ctx.save();
            ctx.globalAlpha = star.opacity;

            if (lNum === 1) { // Factory: Draw small mechanical cog/lines
                ctx.fillStyle = '#475569';
                ctx.fillRect(star.x, star.y, star.size + 2, star.size + 2);
            } else if (lNum === 2) { // Sewer: Green dripping slime drops
                ctx.fillStyle = 'rgba(16, 185, 129, 0.4)';
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.size + 1, 0, Math.PI * 2);
                ctx.fill();
            } else if (lNum === 3) { // Volcano: Lava ashes
                ctx.fillStyle = 'rgba(249, 115, 22, 0.6)';
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.size + 0.5, 0, Math.PI * 2);
                ctx.fill();
            } else if (lNum === 4) { // Lab: Draw cyan grid nodes/crosses
                ctx.strokeStyle = 'rgba(56, 189, 248, 0.2)';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(star.x - 4, star.y);
                ctx.lineTo(star.x + 4, star.y);
                ctx.moveTo(star.x, star.y - 4);
                ctx.lineTo(star.x, star.y + 4);
                ctx.stroke();
            } else if (lNum === 5) { // Deep Sea: Rising bubbles
                ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.size + 2, 0, Math.PI * 2);
                ctx.stroke();
            } else {
                // Generic stars
                ctx.fillStyle = '#fff';
                ctx.fillRect(star.x, star.y, star.size, star.size);
            }

            ctx.restore();
        });

        // Add special scrolling environment layers
        ctx.save();
        if (lNum === 1) { // Factory conveyor belt lines on side
            ctx.fillStyle = 'rgba(255,255,255,0.015)';
            ctx.fillRect(0, 0, 40, height);
            ctx.fillRect(width - 40, 0, 40, height);
            ctx.strokeStyle = 'rgba(255,255,255,0.05)';
            ctx.lineWidth = 2;
            ctx.strokeRect(0, 0, 40, height);
            ctx.strokeRect(width - 40, 0, 40, height);
        } else if (lNum === 3) { // Volcano magma background cracks
            ctx.strokeStyle = 'rgba(239, 68, 68, 0.08)';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(width * 0.25, 0); ctx.lineTo(width * 0.35, height);
            ctx.moveTo(width * 0.75, 0); ctx.lineTo(width * 0.65, height);
            ctx.stroke();
        }
        ctx.restore();
    },

    // Main Game Loop Update Logic
    update() {
        if (this.gameState !== 'playing') return;

        // Parallax progress scrolling
        // If boss fight active, progress scrolling freezes
        if (!this.isBossFight) {
            this.progress += 0.035; // progress velocity
            
            // Spawn educational cards at progress thresholds: 15%, 35%, 55%, 75%, 90%
            const cardThresholds = [15, 35, 55, 75, 90];
            cardThresholds.forEach((threshold, idx) => {
                if (this.progress >= threshold && !this.spawnedCardIndices[idx]) {
                    this.spawnedCardIndices[idx] = true;
                    // Trigger power-up card
                    const spawnX = Math.random() * (this.canvas.width - 60) + 30;
                    this.powerups.push({
                        x: spawnX, y: -20,
                        vx: (Math.random() > 0.5 ? 1 : -1) * (1.8 + Math.random() * 1.2),
                        vy: 2.0 + Math.random() * 1.0,
                        width: 32, height: 32,
                        type: 'fact_card',
                        icon: '💾',
                        factIndex: idx
                    });
                }
            });

            // Trigger Mini-boss at 50%
            if (this.progress >= 50 && !this.spawnedCardIndices['miniboss']) {
                if (this.cardsCollectedInStage < 2) {
                    this.progress = 49.9;
                    const warningDiv = document.getElementById('hud-boss-warning');
                    warningDiv.classList.remove('hidden');
                    warningDiv.textContent = `⚠️ SCAN FOR DATABASE CARDS (${this.cardsCollectedInStage}/2 COLLECTED) ⚠️`;
                } else {
                    document.getElementById('hud-boss-warning').classList.add('hidden');
                    this.spawnedCardIndices['miniboss'] = true;
                    this.isBossFight = true;
                    this.activeBoss = new Boss(this.activeLevelNum, false, this.canvas.width);
                    if (window.sounds) window.sounds.playBossAlert();
                    document.getElementById('hud-boss-warning').classList.remove('hidden');
                    document.getElementById('hud-boss-warning').textContent = "⚠️ WARNING: MINI-BOSS INBOUND ⚠️";
                    setTimeout(() => {
                        if (document.getElementById('hud-boss-warning').textContent.includes("INBOUND")) {
                            document.getElementById('hud-boss-warning').classList.add('hidden');
                        }
                    }, 2200);
                }
            }

            // Trigger final boss at 100%
            if (this.progress >= 100) {
                if (this.cardsCollectedInStage < 5) {
                    this.progress = 99.9;
                    const warningDiv = document.getElementById('hud-boss-warning');
                    warningDiv.classList.remove('hidden');
                    warningDiv.textContent = `🚨 UPLOAD REMAINING DATA CARDS (${this.cardsCollectedInStage}/5 COLLECTED) 🚨`;
                } else {
                    document.getElementById('hud-boss-warning').classList.add('hidden');
                    this.progress = 100;
                    this.isBossFight = true;
                    this.activeBoss = new Boss(this.activeLevelNum, true, this.canvas.width);
                    if (window.sounds) window.sounds.playBossAlert();
                    document.getElementById('hud-boss-warning').classList.remove('hidden');
                    document.getElementById('hud-boss-warning').textContent = "🚨 CRITICAL: SECTOR BOSS DETECTED 🚨";
                    setTimeout(() => {
                        if (document.getElementById('hud-boss-warning').textContent.includes("DETECTED")) {
                            document.getElementById('hud-boss-warning').classList.add('hidden');
                        }
                    }, 2500);
                }
            }
        }

        // Update Player Robot
        this.player.update(this.upgrades, this.keys, this.canvas.width, this.canvas.height);

        // Update Bullets
        this.bullets.forEach(b => {
            b.x += b.vx || 0;
            b.y += b.vy;
        });
        this.bullets = this.bullets.filter(b => b.y > -20 && b.x > -20 && b.x < this.canvas.width + 20);

        // Update Enemy Bullets
        this.enemyBullets.forEach(eb => {
            // Torpedo homing mechanism follows player X slowly
            if (eb.isTorpedo) {
                const diffX = (this.player.x + this.player.width/2) - eb.x;
                eb.vx = Math.sign(diffX) * 1.5;
            }
            eb.x += eb.vx || 0;
            eb.y += eb.vy;

            // Toxic bullet splash when hitting lower area
            if (eb.isToxic && eb.y > this.canvas.height - 120 && !eb.splashed) {
                eb.splashed = true;
                // split into 3 droplets
                this.enemyBullets.push({ x: eb.x, y: eb.y, vx: -2, vy: 3, width: 6, height: 6, color: '#10b981' });
                this.enemyBullets.push({ x: eb.x, y: eb.y, vx: 0, vy: 3.5, width: 6, height: 6, color: '#10b981' });
                this.enemyBullets.push({ x: eb.x, y: eb.y, vx: 2, vy: 3, width: 6, height: 6, color: '#10b981' });
            }
        });
        this.enemyBullets = this.enemyBullets.filter(eb => eb.y < this.canvas.height + 20 && eb.x > -20 && eb.x < this.canvas.width + 20);

        // Update Enemies & Hazards
        this.enemies.forEach(e => {
            e.x += e.vx || 0;
            e.y += e.vy;

            // Drones shoot targeted bullets occasionally
            if (e.isDrone && !this.isBossFight) {
                e.shootCooldown -= 16.67;
                if (e.shootCooldown <= 0) {
                    e.shootCooldown = 2000 + Math.random() * 2000;
                    // Aim bullet at player
                    const diffX = (this.player.x + 20) - e.x;
                    const diffY = (this.player.y + 20) - e.y;
                    const dist = Math.sqrt(diffX*diffX + diffY*diffY);
                    this.enemyBullets.push({
                        x: e.x + e.width/2, y: e.y + e.height,
                        vx: (diffX / dist) * 4,
                        vy: (diffY / dist) * 4,
                        width: 7, height: 7, color: '#ef4444'
                    });
                }
            }
        });
        
        // Filter out enemies that exit the bottom
        this.enemies = this.enemies.filter(e => {
            if (e.y > this.canvas.height + 40) {
                // If standard hazard exits, filter out
                return false;
            }
            return true;
        });

        // Spawn Standard Enemies (if not in boss fight)
        if (!this.isBossFight && Math.random() < 0.02) {
            const width = this.canvas.width;
            const enemyType = Math.random();
            const startX = Math.random() * (width - 60) + 20;

            if (enemyType < 0.4) {
                // Basic Drone
                this.enemies.push({
                    x: startX, y: -40, vx: (Math.random() - 0.5) * 1.5, vy: 2.5,
                    width: 32, height: 32, hp: 15, points: 50, color: '#ef4444',
                    shootCooldown: Math.random() * 3000, isDrone: true
                });
            } else if (enemyType < 0.7) {
                // Zig-zag fighter
                this.enemies.push({
                    x: startX, y: -45, vx: 3, vy: 1.8,
                    width: 42, height: 34, hp: 30, points: 100, color: '#fbbf24',
                    isFighter: true, originX: startX, widthRange: 60
                });
            } else {
                // Obstacle hazard (conveyor crates, volcanos, subsea mines)
                let obsName = "Debris";
                let obsIcon = "📦";
                const stage = this.activeLevelNum;
                if (stage === 1) { obsName = "Factory Crate"; obsIcon = "📦"; }
                else if (stage === 2) { obsName = "Sewage Container"; obsIcon = "🛢️"; }
                else if (stage === 3) { obsName = "Volcanic Boulder"; obsIcon = "☄️"; }
                else if (stage === 4) { obsName = "Saw Blade"; obsIcon = "⚙️"; }
                else if (stage === 5) { obsName = "Deep Naval Mine"; obsIcon = "💥"; }

                this.enemies.push({
                    x: startX, y: -50, vx: 0, vy: 3.5,
                    width: 46, height: 46, hp: 99999, points: 0, // indestructible
                    isObstacle: true, label: obsIcon
                });
            }
        }

        // Zig-zag fighter swing logic
        this.enemies.forEach(e => {
            if (e.isFighter) {
                e.x += e.vx;
                if (Math.abs(e.x - e.originX) > e.widthRange) {
                    e.vx *= -1;
                }
            }
        });

        // Update Powerups
        this.powerups.forEach(po => {
            if (po.type === 'fact_card') {
                po.x += po.vx || 0;
                po.y += po.vy;

                // Bounce off left/right edges
                if (po.x <= 0) {
                    po.x = 0;
                    po.vx = -po.vx;
                } else if (po.x >= this.canvas.width - po.width) {
                    po.x = this.canvas.width - po.width;
                    po.vx = -po.vx;
                }

                // Bounce off top/bottom edges
                if (po.y <= 60) {
                    po.y = 60;
                    po.vy = -po.vy;
                } else if (po.y >= this.canvas.height - po.height) {
                    po.y = this.canvas.height - po.height;
                    po.vy = -po.vy;
                }
            } else {
                po.y += po.vy;
            }
        });
        
        // Filter out standard powerups that exit the bottom (but never filter out fact cards!)
        this.powerups = this.powerups.filter(po => {
            if (po.type === 'fact_card') return true;
            return po.y < this.canvas.height + 40;
        });

        // Update Boss
        if (this.isBossFight && this.activeBoss) {
            this.activeBoss.update(this.player, this.canvas.width, this.canvas.height);
        }

        // Update Particles
        this.particles.forEach(p => {
            p.x += p.vx || 0;
            p.y += p.vy || 0;
            p.life--;
        });
        this.particles = this.particles.filter(p => p.life > 0);

        // Collisions Checks
        this.checkCollisions();

        // Update HUD display values
        this.updateGameplayHUD();
    },

    checkCollisions() {
        const p = this.player;

        // 1. Player bullets hitting enemies/boss
        this.bullets.forEach((b, bIdx) => {
            // check enemies
            this.enemies.forEach((e, eIdx) => {
                if (this.rectIntersect(b, e)) {
                    // Bullet hit!
                    this.bullets.splice(bIdx, 1);
                    e.hp -= 15; // standard bullet damage
                    
                    // Spark particles
                    this.spawnExplosion(b.x, b.y, '#38bdf8');

                    if (e.hp <= 0 && !e.isObstacle) {
                        this.enemies.splice(eIdx, 1);
                        this.score += e.points;
                        if (window.sounds) window.sounds.playExplosion();
                        this.spawnExplosion(e.x + e.width/2, e.y + e.height/2);
                        this.spawnScoreText(e.x + e.width/2, e.y, `+${e.points}`, '#fbbf24');
                        // drop powerup
                        this.spawnPowerup(e.x + e.width/2, e.y + e.height/2);
                    }
                }
            });

            // check active boss
            if (this.isBossFight && this.activeBoss && this.activeBoss.state === 'active') {
                const boss = this.activeBoss;
                if (this.rectIntersect(b, boss)) {
                    this.bullets.splice(bIdx, 1);
                    boss.damage(15);
                    this.spawnExplosion(b.x, b.y, '#38bdf8');
                }
            }
        });

        // 2. Enemy bullets hitting player
        this.enemyBullets.forEach((eb, ebIdx) => {
            if (this.rectIntersect(eb, p)) {
                this.enemyBullets.splice(ebIdx, 1);
                p.damage(20); // standard damage
            }
        });

        // 3. Enemies/hazards crashing into player
        this.enemies.forEach((e, eIdx) => {
            if (this.rectIntersect(e, p)) {
                if (e.isObstacle) {
                    p.damage(30); // Obstacles hurt more
                    // Bounce obstacle away
                    e.y += 30; 
                } else {
                    // Standard enemy crash
                    this.enemies.splice(eIdx, 1);
                    p.damage(25);
                    this.spawnExplosion(e.x + e.width/2, e.y + e.height/2);
                }
            }
        });

        // 4. Player collecting power-ups / cards
        this.powerups.forEach((po, poIdx) => {
            if (this.rectIntersect(po, p)) {
                this.powerups.splice(poIdx, 1);
                
                if (po.type === 'coin') {
                    this.coinsCollected++;
                    this.score += 10;
                    if (window.sounds) window.sounds.playCollect();
                    this.spawnScoreText(po.x, po.y, "+10", '#fef08a');
                }
                else if (po.type === 'repair') {
                    p.health = Math.min(p.maxHealth, p.health + 25);
                    if (window.sounds) window.sounds.playPowerUp();
                    this.spawnScoreText(po.x, po.y, "+25 HP", '#10b981');
                }
                else if (po.type === 'shield') {
                    p.shieldHits = p.maxShieldHits;
                    if (window.sounds) window.sounds.playPowerUp();
                    this.spawnScoreText(po.x, po.y, "SHIELD ACTIVE", '#38bdf8');
                }
                else if (po.type === 'rapid') {
                    p.rapidFireTimer = 10000; // 10 seconds rapid fire
                    if (window.sounds) window.sounds.playPowerUp();
                    this.spawnScoreText(po.x, po.y, "RAPID FIRE", '#38bdf8');
                }
                else if (po.type === 'double') {
                    p.activeWeaponUpgrade = 'double';
                    p.weaponUpgradeTimer = 15000; // 15 seconds double shot
                    if (window.sounds) window.sounds.playPowerUp();
                    this.spawnScoreText(po.x, po.y, "DOUBLE SHOT", '#38bdf8');
                }
                else if (po.type === 'triple') {
                    p.activeWeaponUpgrade = 'triple';
                    p.weaponUpgradeTimer = 15000; // 15 seconds triple shot
                    if (window.sounds) window.sounds.playPowerUp();
                    this.spawnScoreText(po.x, po.y, "TRIPLE SHOT", '#38bdf8');
                }
                else if (po.type === 'smart_bomb') {
                    this.smartBombsCount = Math.min(3, this.smartBombsCount + 1);
                    if (window.sounds) window.sounds.playPowerUp();
                    this.spawnScoreText(po.x, po.y, "+1 SMART BOMB", '#ea580c');
                }
                else if (po.type === 'fact_card') {
                    // Educational Card reveal!
                    this.cardsCollectedInStage++;
                    this.triggerLearningCard(po.factIndex);
                }
            }
        });

        // 5. Volcanic lava warning lines spawning eruptions
        this.particles.forEach((part, partIdx) => {
            if (part.isLavaWarning && part.life === 1) {
                // Warning ended, spawn eruption bullet stream
                const colX = part.x;
                for (let h = 0; h < 6; h++) {
                    this.enemyBullets.push({
                        x: colX - 12 + Math.random()*24,
                        y: 580 + h * 30, // shoot UP from bottom of screen!
                        vx: 0,
                        vy: -7.5,
                        width: 16, height: 16, color: '#f97316'
                    });
                }
            }
        });
    },

    rectIntersect(rect1, rect2) {
        return (
            rect1.x < rect2.x + rect2.width &&
            rect1.x + rect1.width > rect2.x &&
            rect1.y < rect2.y + rect2.height &&
            rect1.y + rect1.height > rect2.y
        );
    },

    // Main Draw Call
    draw() {
        const ctx = this.ctx;
        if (!ctx) return;

        // Clear Canvas
        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // 1. Scrolling background specific to environment
        this.drawParallaxBG();

        // 2. Powerups
        this.powerups.forEach(po => {
            ctx.save();
            ctx.fillStyle = '#fff';
            ctx.font = '22px Outfit, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(po.icon || '🪙', po.x + po.width/2, po.y + po.height/2);
            ctx.restore();
        });

        // 3. Bullets
        ctx.fillStyle = '#38bdf8'; // Blue laser player
        this.bullets.forEach(b => {
            ctx.fillRect(b.x, b.y, b.width, b.height);
        });

        // 4. Enemy Bullets
        this.enemyBullets.forEach(eb => {
            ctx.fillStyle = eb.color || '#ef4444';
            ctx.fillRect(eb.x, eb.y, eb.width, eb.height);
        });

        // 5. Enemies / Obstacles
        this.enemies.forEach(e => {
            ctx.save();
            if (e.isObstacle) {
                // Draw rotating red obstacle
                ctx.fillStyle = e.color || '#e2e8f0';
                ctx.font = '28px Outfit, sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(e.label || '📦', e.x + e.width/2, e.y + e.height/2);
            } else {
                // Draw robotic ship style enemy
                ctx.fillStyle = e.color || '#ef4444';
                ctx.beginPath();
                ctx.moveTo(e.x, e.y);
                ctx.lineTo(e.x + e.width, e.y);
                ctx.lineTo(e.x + e.width/2, e.y + e.height);
                ctx.closePath();
                ctx.fill();

                // Core engine dot
                ctx.fillStyle = '#fff';
                ctx.fillRect(e.x + e.width/2 - 3, e.y + 4, 6, 6);
            }
            ctx.restore();
        });

        // 6. Boss
        if (this.isBossFight && this.activeBoss) {
            this.activeBoss.draw(ctx);
        }

        // 7. Player Ship
        this.player.draw(ctx, this.upgrades);

        // 8. Particles (Explosions and Floating texts)
        this.particles.forEach(p => {
            ctx.save();
            if (p.isLavaWarning) {
                // Volcanic warning line
                ctx.strokeStyle = 'rgba(239, 68, 68, 0.4)';
                ctx.lineWidth = Math.floor(Date.now() / 100) % 2 === 0 ? 4 : 2;
                ctx.beginPath();
                ctx.moveTo(p.x, 0);
                ctx.lineTo(p.x, 580);
                ctx.stroke();
            } else if (p.isSmartBombRing) {
                // Expansive white smart bomb wave
                const radius = (1.0 - p.life / p.maxLife) * 800;
                ctx.strokeStyle = 'rgba(255, 255, 255, ' + (p.life / p.maxLife) + ')';
                ctx.lineWidth = 15;
                ctx.beginPath();
                ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
                ctx.stroke();
            } else if (p.text) {
                // floating points
                ctx.fillStyle = p.color;
                ctx.font = 'bold 12px Outfit, sans-serif';
                ctx.textAlign = 'center';
                ctx.globalAlpha = p.life / p.maxLife;
                ctx.fillText(p.text, p.x, p.y);
            } else {
                // Standard explosion sparks
                ctx.fillStyle = p.color;
                ctx.globalAlpha = p.life / p.maxLife;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size * (p.life / p.maxLife), 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.restore();
        });
    },

    // Main Engine Tick Loop
    loop() {
        requestAnimationFrame(() => this.loop());
        
        // Update states
        if (this.gameState === 'playing') {
            this.update();
        }
        
        // Draw always
        this.draw();
    }
};

window.gameEngine = gameEngine;

// Initialize Kaboom
kaboom({
    global: true,
    fullscreen: false,
    scale: 1,
    debug: false,
    clearColor: [0, 0, 0, 1],
    width: 800,
    height: 600,
    crisp: true
});

// Game scene
scene("game", () => {
    // Player
    const player = add([
        rect(32, 32),
        pos(100, 520),
        color(0, 255, 0),
        area(),
        "player"
    ]);

    // Ground platform
    add([
        rect(800, 40),
        pos(0, 560),
        color(139, 69, 19),
        area(),
        "platform"
    ]);

    // Floating platforms
    add([
        rect(120, 20),
        pos(200, 400),
        color(139, 69, 19),
        area(),
        "platform"
    ]);

    add([
        rect(120, 20),
        pos(400, 300),
        color(139, 69, 19),
        area(),
        "platform"
    ]);

    add([
        rect(120, 20),
        pos(600, 200),
        color(139, 69, 19),
        area(),
        "platform"
    ]);

    add([
        rect(120, 20),
        pos(100, 200),
        color(139, 69, 19),
        area(),
        "platform"
    ]);

    // Player physics variables
    let playerVelY = 0;
    let isGrounded = false;
    const GRAVITY = 800;
    const JUMP_FORCE = -600;
    const SPEED = 200;

    // Player movement
    onKeyDown("left", () => {
        player.move(-SPEED, 0);
    });

    onKeyDown("right", () => {
        player.move(SPEED, 0);
    });

    onKeyPress("space", () => {
        if (isGrounded) {
            playerVelY = JUMP_FORCE;
            isGrounded = false;
        }
    });

    // Alternative controls
    onKeyDown("a", () => {
        player.move(-SPEED, 0);
    });

    onKeyDown("d", () => {
        player.move(SPEED, 0);
    });

    onKeyPress("w", () => {
        if (isGrounded) {
            playerVelY = JUMP_FORCE;
            isGrounded = false;
        }
    });

    // Physics update
    onUpdate(() => {
        // Apply gravity
        playerVelY += GRAVITY * dt();
        
        // Move player vertically
        player.pos.y += playerVelY * dt();

        // Check collision with platforms
        isGrounded = false;
        const platforms = get("platform");
        
        for (const platform of platforms) {
            if (player.isColliding(platform)) {
                // Check if landing on top of platform
                if (playerVelY > 0 && player.pos.y < platform.pos.y) {
                    player.pos.y = platform.pos.y - 32;
                    playerVelY = 0;
                    isGrounded = true;
                }
            }
        }

        // Keep player in bounds
        if (player.pos.x < 0) player.pos.x = 0;
        if (player.pos.x > 800 - 32) player.pos.x = 800 - 32;
        
        // Reset if player falls off
        if (player.pos.y > 600) {
            player.pos = vec2(100, 520);
            playerVelY = 0;
        }
    });

    // Instructions
    add([
        text("Use A/D or Arrow Keys to move, W or Space to jump", { size: 16 }),
        pos(10, 10),
        color(255, 255, 255),
        fixed()
    ]);

    // Debug info
    add([
        text("", { size: 14 }),
        pos(10, 40),
        color(255, 255, 0),
        fixed(),
        "debug"
    ]);

    // Update debug info
    onUpdate(() => {
        const debugText = get("debug")[0];
        debugText.text = `Pos: (${Math.round(player.pos.x)}, ${Math.round(player.pos.y)}) | VelY: ${Math.round(playerVelY)} | Grounded: ${isGrounded}`;
    });
});

// Start the game
go("game");

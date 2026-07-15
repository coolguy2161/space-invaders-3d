const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const ship = {
    x: canvas.width / 2,
    y: canvas.height - 80,
    width: 40,
    height: 40,
    speed: 6
};

const keys = {};

window.addEventListener("keydown", (e) => {
    keys[e.key.toLowerCase()] = true;
});

window.addEventListener("keyup", (e) => {
    keys[e.key.toLowerCase()] = false;
});

function update() {
    if (keys["w"]) ship.y -= ship.speed;
    if (keys["s"]) ship.y += ship.speed;
    if (keys["a"]) ship.x -= ship.speed;
    if (keys["d"]) ship.x += ship.speed;

    // Keep the ship on the screen
    ship.x = Math.max(0, Math.min(canvas.width - ship.width, ship.x));
    ship.y = Math.max(0, Math.min(canvas.height - ship.height, ship.y));
}

function draw() {
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw stars
    ctx.fillStyle = "white";
    for (let i = 0; i < 100; i++) {
        ctx.fillRect(
            (i * 97) % canvas.width,
            (i * 53) % canvas.height,
            2,
            2
        );
    }

    // Draw spaceship
    ctx.fillStyle = "lime";
    ctx.fillRect(ship.x, ship.y, ship.width, ship.height);

    ctx.fillStyle = "white";
    ctx.font = "20px Arial";
    ctx.fillText("WASD to Move", 20, 30);
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

gameLoop();
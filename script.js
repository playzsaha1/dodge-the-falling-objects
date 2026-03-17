const game = document.getElementById("game");
const scoreText = document.getElementById("score");
const hitSound = document.getElementById("hitSound");
const powerSound = document.getElementById("powerSound");

let player = document.createElement("div");
player.classList.add("player");
game.appendChild(player);

let playerX = 175;
let score = 0;
let speed = 3;
let enemies = [];
let powers = [];
let shield = false;

// Spawn enemies
function spawnEnemy() {
  let e = document.createElement("div");
  e.classList.add("enemy");
  e.style.left = Math.random() * 360 + "px";
  e.y = -40;
  enemies.push(e);
  game.appendChild(e);
}

// Spawn power-ups
function spawnPower() {
  let p = document.createElement("div");
  p.classList.add("power");
  p.style.left = Math.random() * 360 + "px";
  p.y = -30;
  powers.push(p);
  game.appendChild(p);
}

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft" && playerX > 0) playerX -= 20;
  if (e.key === "ArrowRight" && playerX < 350) playerX += 20;
  player.style.left = playerX + "px";
});

function gameLoop() {
  score++;
  scoreText.textContent = "Score: " + score;

  // CRAZY MODE
  if (score > 500) {
    game.style.borderColor = "yellow";
    game.style.transform = "rotate(" + (Math.random() * 4 - 2) + "deg)";
    speed = 6;
  }

  // Move enemies
  enemies.forEach((e, i) => {
    e.y += speed;
    e.style.top = e.y + "px";

    if (e.y > 600) {
      e.remove();
      enemies.splice(i, 1);
      spawnEnemy();
    }

    // Collision
    if (
      e.y > 530 &&
      e.offsetLeft < playerX + 50 &&
      e.offsetLeft + 40 > playerX
    ) {
      if (!shield) {
        hitSound.play();
        alert("Game Over! Score: " + score);
        location.reload();
      } else {
        shield = false;
        player.style.background = "cyan";
        e.remove();
        enemies.splice(i, 1);
      }
    }
  });

  // Move power-ups
  powers.forEach((p, i) => {
    p.y += 3;
    p.style.top = p.y + "px";

    if (p.y > 600) {
      p.remove();
      powers.splice(i, 1);
    }

    // Collect power
    if (
      p.y > 530 &&
      p.offsetLeft < playerX + 50 &&
      p.offsetLeft + 30 > playerX
    ) {
      powerSound.play();
      activatePower();
      p.remove();
      powers.splice(i, 1);
    }
  });

  requestAnimationFrame(gameLoop);
}

function activatePower() {
  let type = Math.floor(Math.random() * 3);

  if (type === 0) {
    speed = 1.5;
    setTimeout(() => speed = 3, 3000);
  }

  if (type === 1) {
    shield = true;
    player.style.background = "lime";
    setTimeout(() => {
      shield = false;
      player.style.background = "cyan";
    }, 4000);
  }

  if (type === 2) {
    score += 100;
  }
}

// Start game
spawnEnemy();
spawnEnemy();
spawnEnemy();
setInterval(spawnPower, 5000);

gameLoop();

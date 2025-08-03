const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const TILE_SIZE = 32;
const ROWS = mapData.length;
const COLS = mapData[0].length;
canvas.width = COLS * TILE_SIZE;
canvas.height = ROWS * TILE_SIZE;

// Load saved player position or default
const savedPosition = JSON.parse(localStorage.getItem("playerPosition")) || { x: 1, y: 1 };

// Load visited flowers from localStorage or empty Set
const savedFlowers = JSON.parse(localStorage.getItem("visitedFlowers")) || [];
const visitedFlowers = new Set(savedFlowers);

let player = {
  x: savedPosition.x,
  y: savedPosition.y,
  sprite: new Image(),
};

player.sprite.src = "assets/characters/girl.png";

// Load tile images
const tiles = {
  0: "assets/tiles/grass.png",
  1: "assets/tiles/wall.webp",
  2: "assets/tiles/flower.png",
  3: "assets/tiles/dirt.png",
  4: "assets/tiles/arrow.png",
  5: "assets/characters/boy.png",
  6: "assets/tiles/white.webp"
};

let tileImages = {};
for (let key in tiles) {
  tileImages[key] = new Image();
  tileImages[key].src = tiles[key];
}

// Map flower tile coordinates to game levels
const flowerLevels = {
  "10,1": "components/level1.html",
  "13,11": "components/level2.html",
  "10,11": "components/level3.html",
  "1,7": "components/level4.html",
  "1,13": "components/level5.html",
  "5,13": "components/level6.html"
};

function drawGame() {
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      let tile = mapData[row][col];
      ctx.drawImage(tileImages[tile], col * TILE_SIZE, row * TILE_SIZE, TILE_SIZE, TILE_SIZE);
    }
  }
  ctx.drawImage(player.sprite, player.x * TILE_SIZE, player.y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
}

function canMove(x, y) {
  if (x < 0 || x >= COLS || y < 0 || y >= ROWS) return false;
  return mapData[y][x] !== 1;
}

document.addEventListener("keydown", (e) => {
  let newX = player.x;
  let newY = player.y;

  if (e.key === "ArrowUp") newY--;
  if (e.key === "ArrowDown") newY++;
  if (e.key === "ArrowLeft") newX--;
  if (e.key === "ArrowRight") newX++;

  if (canMove(newX, newY)) {
    player.x = newX;
    player.y = newY;

    // Save position
    localStorage.setItem("playerPosition", JSON.stringify({ x: player.x, y: player.y }));

    handleTileEvent(newX, newY);
  }

  drawGame();
});

function handleTileEvent(x, y) {
  const tile = mapData[y][x];
  const key = `${x},${y}`;

  if (tile === 2 && !visitedFlowers.has(key)) {
    visitedFlowers.add(key);
    localStorage.setItem("visitedFlowers", JSON.stringify([...visitedFlowers]));

    if (flowerLevels[key]) {
      setTimeout(() => {
        window.location.href = flowerLevels[key];
      }, 500);
    } else {
      alert("🌸 You found a flower from him 💕");
    }
  }

  if (x === 14 && y === 13) { // Corrected the coordinates based on the new map
    alert("🎉 You reached your surprise! Opening now...");
    window.location.href = "https://your-secret-website.com";
  }
}

function resetGame() {
  localStorage.clear();
  window.location.reload();
}

window.onload = () => {
  drawGame();
};
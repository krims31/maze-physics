const ball = {x: 200, y: 200, vx: 0, vy: 0, r: 10};

const G = 1500;

function updateBall(dt) {
  ball.vy += G * dt; // px/s * s
  ball.x += ball.vx * dt;
  ball.y += ball.vy * dt;
}

function drawBall(ctx, ball) {
  ctx.beginPath();

  ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
  ctx.fillStyle = "#f4a";
  ctx.fill();
}

function resolveCollisions() {
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      if (grid[r][c].walls & 4) {
        const x = offsetX + c * CELL;
        const y = offsetY + r * CELL;
        
        resolveSegment(ball, x, y + CELL, x + CELL, y + CELL)
      }
    }
  }
}

function resolveSegment(ball, x1, y1, x2, y2) {};

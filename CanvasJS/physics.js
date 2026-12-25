const ball = {x: 800, y: 200, vx: 0, vy: 0, r: 10};

const G = 1500;
const restitution = 0.7;

const keys = {left: "ArrowLeft", right: "ArrowRight", up: "ArrowUp", down:  "ArrowDown"};  

const pressed = {left: false, right: false, up: false, down: false};

document.addEventListener('keydown', (e) => {
  if (e.key === keys.left) {
    pressed.left = true;
  } else if (e.key === keys.right) {
    pressed.right = true;
  } else if (e.key === keys.up) {
    pressed.up = true
  } else if (e.key === keys.down) {
    pressed.down = true
  }
})

document.addEventListener('keyup', (e) => {
  if (e.key === keys.left) {
    pressed.left = false;
  } else if (e.key === keys.right) {
    pressed.right = false;
  } else if (e.key === keys.up) {
    pressed.up = false
  } else if (e.key === keys.down) {
    pressed.down = false
  }
})

function updateBall(dt) {
  let gx = 0;
  let gy = G;

  if (pressed.left) {
    gx = -G;
  }

  if (pressed.right) {
    gx = G
  }

  if (pressed.up) {
    gy = -G 
  }

  if (pressed.down) {
    gy = 2 * G
  }

  ball.vx += gx * dt;
  ball.vy += gy * dt;
  ball.x += ball.vx * dt;
  ball.y += ball.vy * dt;

  resolveCollisions();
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

      if (grid[r][c].walls & 1) {
        const x = offsetX + c * CELL;
        const y = offsetY + r * CELL;

        resolveSegment(ball, x, y, x + CELL, y)
      }

     if (grid[r][c].walls & 2) {
        const x = offsetX + c * CELL;
        const y = offsetY + r * CELL;

        resolveSegment(ball, x + CELL, y, x + CELL, y + CELL);
      }

      if (grid[r][c].walls & 8) {
        const x = offsetX + c * CELL;
        const y = offsetY + r * CELL;

        resolveSegment(ball, x, y, x, y + CELL);
      }
    }
  }
}

function resolveSegment(ball, x1, y1, x2, y2) {
  // Vector
  const abx = x2 - x1;
  const aby = y2 - y1;

  // Vector from start to ball
  const apx = ball.x - x1;
  const apy = ball.y - y1;

  // Parameter projection 
  let t = (apx * abx + apy * aby) / (abx * abx + aby * aby);

  if (t < 0) {
    t = 0;
  } else if (t > 1) {
    t = 1;
  }

  // Near dot on segment
  let cx = x1 + t * abx;
  let cy = y1 + t * aby;

  // Vector from near dot to center ball and distance
  let dx = ball.x - cx;
  let dy = ball.y - cy;

  // Sum Sqrt
  let sqr = Math.sqrt(dx * dx + dy * dy);

  if (sqr < 0.0001) {
    return;
  }

  if (sqr < ball.r) {
   // Normal
   let nx = dx / sqr
   let ny = dy / sqr

 
   // Deep 
   let depth = ball.r - sqr;

   // Pushing 
   ball.x += nx * depth;
   ball.y += ny * depth; 

   let vn = ball.vx * nx + ball.vy * ny;
  
   if (vn < 0) { 
    ball.vx -= (1 + restitution) * vn * nx;
    ball.vy -= (1 + restitution) * vn * ny;
   }
  }
};

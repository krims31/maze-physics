const ball = {x: 800, y: 200, vx: 0, vy: 0, r: 10};

const G = 1500;
const restitution = 0.7;
const BREAK_SPEED = 500;
let SHAKE = 0;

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
        
        resolveSegment(ball, x, y + CELL, x + CELL, y + CELL, r, c, 4)
      }

      if (grid[r][c].walls & 1) {
        const x = offsetX + c * CELL;
        const y = offsetY + r * CELL;

        resolveSegment(ball, x, y, x + CELL, y, r, c, 1)
      }

     if (grid[r][c].walls & 2) {
        const x = offsetX + c * CELL;
        const y = offsetY + r * CELL;

        resolveSegment(ball, x + CELL, y, x + CELL, y + CELL, r, c, 2);
      }

      if (grid[r][c].walls & 8) {
        const x = offsetX + c * CELL;
        const y = offsetY + r * CELL;

        resolveSegment(ball, x, y, x, y + CELL, r, c, 8);
      }
    }
  }
}

function resolveSegment(ball, x1, y1, x2, y2, r, c, dir) {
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
 
   if (vn < -BREAK_SPEED) {
      grid[r][c].walls &= ~dir

     SHAKE = Math.max(SHAKE, 20);
    
      let nr, nc, opposite;
      
     if (dir === 1) {
       nr = r - 1;
       nc = c;

       opposite = 4 
      
      } else if (dir === 2) {
        nr = r
        nc = c + 1

        opposite = 8

      } else if (dir === 4) {
        nr = r + 1
        nc = c

        opposite = 1

      } else if (dir === 8) {
        nr = r
        nc = c - 1

        opposite = 2

      }

       if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
           grid[nr][nc].walls &= ~opposite
      }

      ball.vx *= 0.5;
      ball.vy *= 0.5; 
   } else if (vn < 0) {
      SHAKE = Math.max(SHAKE, Math.abs(vn) * 0.01)

      ball.vx -= (1 + restitution) * vn * nx;
      ball.vy -= (1 + restitution) * vn * ny;
   }
  }
};

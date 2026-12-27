console.log('main.js loaded');
console.log('canvas:', document.getElementById('game'));

const canvas = document.getElementById('game')
const ctx = canvas.getContext('2d');

let offsetX = 0;
let offsetY = 0;

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

let lastTime = 0;


function loop(now) {
  if (lastTime === 0) lastTime = now;
  const dt = Math.min((now - lastTime) / 1000, 0.05);
  
  lastTime = now;

  update(dt);
  render()

  requestAnimationFrame(loop);
}

function update(dt) {
  SHAKE *= Math.pow(0.001, dt)

  if (SHAKE < 0.05) {
    SHAKE = 0
  }
  updateBall(dt);
}

function render() {
  ctx.fillStyle = '#111';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  offsetX = (canvas.width - cols * CELL) / 2;
  offsetY = (canvas.height - rows * CELL) / 2;

  ctx.save();

  if (SHAKE > 0) {
    const sx = (Math.random() - 0.5) * 2 * SHAKE;
    const sy = (Math.random() - 0.5) * 2 * SHAKE;

    ctx.translate(sx, sy);
  }

  drawMaze(ctx, grid, offsetX, offsetY, CELL)
  drawBall(ctx, ball);

 ctx.restore();
}

window.addEventListener('resize', resize)

resize();
requestAnimationFrame(loop);

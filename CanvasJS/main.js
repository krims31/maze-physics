console.log('main.js loaded');
console.log('canvas:', document.getElementById('game'));

const canvas = document.getElementById('game')
const ctx = canvas.getContext('2d');

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const offsetX = 0;
  const offsetY = 0;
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
  updateBall(dt);
}

function render() {
  ctx.fillStyle = '#111';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  offsetX = (canvas.width - cols * CELL) / 2;
  offsetY = (canvas.height - rows * CELL) / 2;

  drawMaze(ctx, grid, offsetX, offsetY, CELL)
  drawBall(ctx, ball);
}

window.addEventListener('resize', resize)

resize();
requestAnimationFrame(loop);

console.log('main.js loaded');
console.log('canvas:', document.getElementById('game'));

const canvas = document.getElementById('game')
const ctx = canvas.getContext('2d');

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

function update() {
  
}

function render() {
  ctx.fillStyle = '#111';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#4af';
  ctx.fillRect(100, 100, 50, 50);
}

window.addEventListener('resize', resize)

resize();
requestAnimationFrame(loop);

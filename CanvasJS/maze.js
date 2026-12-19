const cols = 15;
const rows = 15;
const CELL = 40;

const grid = []

for (let r = 0; r < rows; r++) {
  const row = []
  for (let c = 0; c < cols; c++) {
    row.push({walls: 0b1111, visited: false, alive: true})
  }
  grid.push(row);
}

grid[0, 0].visited = true;

let stack = [[0, 0]];

while (stack.length > 0) {
  const [r, c] = stack[stack.length - 1];
  const neighbors = []
  
  { const nr = r - 1;
    const nc = c;

    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
      if (grid[nr][nc].visited === false) {
        neighbors.push({nr, nc, dir: 0}) 
      }
    }
  }

  { const nr = r;
    const nc = c + 1;
  
    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
      if (grid[nr][nc].visited === false) {
        neighbors.push({nr, nc, dir: 1}) 
      }
    }
  }

  { const nr = r + 1;
    const nc = c;

    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
      if (grid[nr][nc].visited === false) {
        neighbors.push({nr, nc, dir: 2}) 
      }
    }
  }

  { const nr = r;
    const nc = c - 1;

    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
      if (grid[nr][nc].visited === false) {
        neighbors.push({nr, nc, dir: 3}) 
      }
    }
  }

  if (neighbors.length > 0) {
    const idx = Math.floor(Math.random() * neighbors.length);
    const {nr, nc, dir} = neighbors[idx];
    grid[r][c].walls &= ~(1 << dir);

    grid[nr][nc].walls &= ~(1 << ((dir + 2) % 4))

    grid[nr][nc].visited = true;
    stack.push([nr, nc])
  } else {
    stack.pop();
  }
}

console.log('visited', grid.flat().filter(c => c.visited).length);
console.log('walls sum', grid.flat().reduce((s, c) => s + c.walls.toString(2).split('1').length - 1, 0))

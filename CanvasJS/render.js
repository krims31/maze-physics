function drawMaze(ctx, grid, offsetX, offsetY, CELL) {
  ctx.strokeStyle = "#4af";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";

  ctx.beginPath();

  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      const cell = grid[r][c]
      const x = offsetX + c * CELL;
      const y = offsetY + r * CELL;

      if (cell.walls & 1) {
        ctx.moveTo(x, y);
        ctx.lineTo(x + CELL, y);
      }

      if (cell.walls & 2) {
        ctx.moveTo(x + CELL, y);
        ctx.lineTo(x + CELL, y + CELL);
      }

      if (cell.walls & 4) {
        ctx.moveTo(x, y + CELL);
        ctx.lineTo(x + CELL, y + CELL);
      }

      if (cell.walls & 8) {
        ctx.moveTo(x, y)
        ctx.lineTo(x, y + CELL)
      }
    }
  }
  ctx.stroke();
}

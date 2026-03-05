const { TetrisGame } = require('../src/game');
require('./style.css');

const CANVAS_WIDTH = 10;
const CANVAS_HEIGHT = 20;
const CELL_SIZE = 30;

class GameRenderer {
  constructor(canvasElement) {
    this.canvasElement = canvasElement;
    this.ctx = null;
    this.initCanvas();
  }

  initCanvas() {
    const canvas = document.createElement('canvas');
    canvas.width = CANVAS_WIDTH * CELL_SIZE;
    canvas.height = CANVAS_HEIGHT * CELL_SIZE;
    canvas.style.border = '2px solid white';
    this.canvasElement.appendChild(canvas);
    this.ctx = canvas.getContext('2d');
  }

  render(gameState) {
    this.clearCanvas();
    this.drawGrid(gameState.board);
    this.drawCurrentPiece(gameState.currentPiece, gameState.currentPosition);
  }

  clearCanvas() {
    this.ctx.fillStyle = '#000000';
    this.ctx.fillRect(0, 0, CANVAS_WIDTH * CELL_SIZE, CANVAS_HEIGHT * CELL_SIZE);
  }

  drawGrid(grid) {
    for (let r = 0; r < grid.length; r++) {
      for (let c = 0; c < grid[r].length; c++) {
        if (grid[r][c]) {
          this.drawCell(c, r, grid[r][c]);
        }
      }
    }
  }

  drawCurrentPiece(piece, position) {
    for (let r = 0; r < piece.shape.length; r++) {
      for (let c = 0; c < piece.shape[r].length; c++) {
        if (piece.shape[r][c]) {
          const x = position.col + c;
          const y = position.row + r;
          if (y >= 0) {
            this.drawCell(x, y, piece.color);
          }
        }
      }
    }
  }

  drawCell(x, y, color) {
    this.ctx.fillStyle = color;
    this.ctx.fillRect(x * CELL_SIZE, y * CELL_SIZE, CELL_SIZE - 1, CELL_SIZE - 1);
    this.ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    this.ctx.strokeRect(x * CELL_SIZE, y * CELL_SIZE, CELL_SIZE - 1, CELL_SIZE - 1);
  }
}

class GameController {
  constructor() {
    this.game = new TetrisGame(CANVAS_WIDTH, CANVAS_HEIGHT);
    this.renderer = new GameRenderer(document.getElementById('game-canvas'));
    this.lastTime = Date.now();
    this.setupEventListeners();
    this.updateUI();
  }

  setupEventListeners() {
    document.addEventListener('keydown', (e) => this.handleKeyPress(e));
    document.getElementById('pause-btn').addEventListener('click', () => this.togglePause());
    document.getElementById('restart-btn').addEventListener('click', () => this.restart());
  }

  handleKeyPress(e) {
    if (this.game.gameOver) return;

    switch(e.key) {
      case 'ArrowLeft':
        e.preventDefault();
        this.game.moveLeft();
        break;
      case 'ArrowRight':
        e.preventDefault();
        this.game.moveRight();
        break;
      case 'ArrowUp':
        e.preventDefault();
        this.game.rotatePiece();
        break;
      case 'ArrowDown':
        e.preventDefault();
        this.game.moveDown();
        break;
      case ' ':
        e.preventDefault();
        this.game.dropToBottom();
        break;
    }
  }

  update() {
    const now = Date.now();
    const deltaTime = now - this.lastTime;
    this.lastTime = now;

    if (!this.game.gameOver && !this.game.paused) {
      this.game.update(deltaTime);
    }

    this.renderer.render(this.game.getGameState());
    this.updateUI();

    if (this.game.gameOver) {
      alert(`遊戲結束！\n最終分數: ${this.game.score}\n等級: ${this.game.level}`);
    }

    requestAnimationFrame(() => this.update());
  }

  updateUI() {
    document.getElementById('score').textContent = this.game.score;
    document.getElementById('level').textContent = this.game.level;
  }

  togglePause() {
    this.game.togglePause();
    const btn = document.getElementById('pause-btn');
    btn.textContent = this.game.paused ? '繼續' : '暫停';
  }

  restart() {
    this.game.reset();
    this.lastTime = Date.now();
    document.getElementById('pause-btn').textContent = '暫停';
  }
}

// 遊戲啟動
document.addEventListener('DOMContentLoaded', () => {
  const controller = new GameController();
  controller.update();
});

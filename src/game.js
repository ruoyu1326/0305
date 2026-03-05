// 方塊形狀定義
const PIECE_SHAPES = {
  I: [
    [1, 1, 1, 1]
  ],
  O: [
    [1, 1],
    [1, 1]
  ],
  T: [
    [0, 1, 0],
    [1, 1, 1]
  ],
  L: [
    [1, 0],
    [1, 0],
    [1, 1]
  ],
  J: [
    [0, 1],
    [0, 1],
    [1, 1]
  ],
  S: [
    [0, 1, 1],
    [1, 1, 0]
  ],
  Z: [
    [1, 1, 0],
    [0, 1, 1]
  ]
};

// 遊戲棋盤類
class Board {
  constructor(width = 10, height = 20) {
    this.width = width;
    this.height = height;
    this.grid = this.createEmptyGrid();
  }

  createEmptyGrid() {
    return Array(this.height).fill(null).map(() => Array(this.width).fill(0));
  }

  isValidPosition(piece, row, col) {
    for (let r = 0; r < piece.shape.length; r++) {
      for (let c = 0; c < piece.shape[r].length; c++) {
        if (piece.shape[r][c]) {
          const newRow = row + r;
          const newCol = col + c;

          if (
            newRow < 0 || newRow >= this.height ||
            newCol < 0 || newCol >= this.width ||
            this.grid[newRow][newCol]
          ) {
            return false;
          }
        }
      }
    }
    return true;
  }

  placePiece(piece, row, col) {
    for (let r = 0; r < piece.shape.length; r++) {
      for (let c = 0; c < piece.shape[r].length; c++) {
        if (piece.shape[r][c]) {
          this.grid[row + r][col + c] = piece.color;
        }
      }
    }
  }

  clearLines() {
    let linesCleared = 0;
    for (let r = this.height - 1; r >= 0; r--) {
      if (this.grid[r].every(cell => cell !== 0)) {
        this.grid.splice(r, 1);
        this.grid.unshift(Array(this.width).fill(0));
        linesCleared++;
        r++; // 檢查相同的行
      }
    }
    return linesCleared;
  }

  reset() {
    this.grid = this.createEmptyGrid();
  }
}

// 方塊類
class Piece {
  constructor(type) {
    this.type = type;
    this.shape = JSON.parse(JSON.stringify(PIECE_SHAPES[type]));
    this.color = this.getColorByType(type);
    this.rotation = 0;
  }

  getColorByType(type) {
    const colors = {
      I: '#00f0f0', // 青色
      O: '#f0f000', // 黃色
      T: '#a000f0', // 紫色
      L: '#f0a000', // 橙色
      J: '#0000f0', // 藍色
      S: '#00f000', // 綠色
      Z: '#f00000'  // 紅色
    };
    return colors[type] || '#ffffff';
  }

  rotate() {
    const n = this.shape.length;
    const rotated = Array(this.shape[0].length).fill(null).map(() => Array(n).fill(0));

    for (let r = 0; r < n; r++) {
      for (let c = 0; c < this.shape[r].length; c++) {
        rotated[this.shape[r].length - 1 - c][r] = this.shape[r][c];
      }
    }

    this.shape = rotated;
    this.rotation = (this.rotation + 1) % 4;
  }

  static createRandom() {
    const types = Object.keys(PIECE_SHAPES);
    const randomType = types[Math.floor(Math.random() * types.length)];
    return new Piece(randomType);
  }
}

// 遊戲類
class TetrisGame {
  constructor(boardWidth = 10, boardHeight = 20) {
    this.board = new Board(boardWidth, boardHeight);
    this.currentPiece = Piece.createRandom();
    this.nextPiece = Piece.createRandom();
    this.currentPosition = { row: 0, col: Math.floor(boardWidth / 2) - 1 };
    this.score = 0;
    this.level = 1;
    this.gameOver = false;
    this.paused = false;
    this.dropCounter = 0;
    this.dropInterval = 1000; // 毫秒
  }

  moveLeft() {
    if (this.board.isValidPosition(this.currentPiece, this.currentPosition.row, this.currentPosition.col - 1)) {
      this.currentPosition.col--;
      return true;
    }
    return false;
  }

  moveRight() {
    if (this.board.isValidPosition(this.currentPiece, this.currentPosition.row, this.currentPosition.col + 1)) {
      this.currentPosition.col++;
      return true;
    }
    return false;
  }

  rotatePiece() {
    this.currentPiece.rotate();
    if (!this.board.isValidPosition(this.currentPiece, this.currentPosition.row, this.currentPosition.col)) {
      // 旋轉回去
      for (let i = 0; i < 3; i++) {
        this.currentPiece.rotate();
      }
      return false;
    }
    return true;
  }

  moveDown() {
    if (this.board.isValidPosition(this.currentPiece, this.currentPosition.row + 1, this.currentPosition.col)) {
      this.currentPosition.row++;
      return true;
    } else {
      this.placePiece();
      return false;
    }
  }

  dropToBottom() {
    while (this.moveDown()) {
      // 持續下降直到無法移動
    }
  }

  placePiece() {
    this.board.placePiece(this.currentPiece, this.currentPosition.row, this.currentPosition.col);
    const linesCleared = this.board.clearLines();
    
    // 計算分數
    const points = [0, 40, 100, 300, 1200];
    this.score += points[linesCleared] * this.level;
    
    // 更新等級
    this.level = Math.floor(this.score / 1000) + 1;
    
    // 準備下一個方塊
    this.currentPiece = this.nextPiece;
    this.nextPiece = Piece.createRandom();
    this.currentPosition = { row: 0, col: Math.floor(this.board.width / 2) - 1 };
    
    // 檢查遊戲是否結束
    if (!this.board.isValidPosition(this.currentPiece, this.currentPosition.row, this.currentPosition.col)) {
      this.gameOver = true;
    }
  }

  update(deltaTime) {
    if (this.gameOver || this.paused) return;
    
    this.dropCounter += deltaTime;
    const dropSpeed = Math.max(100, this.dropInterval - (this.level - 1) * 50);
    
    if (this.dropCounter > dropSpeed) {
      this.moveDown();
      this.dropCounter = 0;
    }
  }

  togglePause() {
    this.paused = !this.paused;
  }

  reset() {
    this.board.reset();
    this.currentPiece = Piece.createRandom();
    this.nextPiece = Piece.createRandom();
    this.currentPosition = { row: 0, col: Math.floor(this.board.width / 2) - 1 };
    this.score = 0;
    this.level = 1;
    this.gameOver = false;
    this.paused = false;
    this.dropCounter = 0;
  }

  getGameState() {
    return {
      board: this.board.grid,
      currentPiece: this.currentPiece,
      currentPosition: this.currentPosition,
      nextPiece: this.nextPiece,
      score: this.score,
      level: this.level,
      gameOver: this.gameOver,
      paused: this.paused
    };
  }
}

module.exports = { Board, Piece, TetrisGame, PIECE_SHAPES };

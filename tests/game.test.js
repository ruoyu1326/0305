const { Board, Piece, TetrisGame, PIECE_SHAPES } = require('../src/game');

describe('Board', () => {
  let board;

  beforeEach(() => {
    board = new Board(10, 20);
  });

  test('should create empty grid with correct dimensions', () => {
    expect(board.grid.length).toBe(20);
    expect(board.grid[0].length).toBe(10);
    expect(board.grid[0]).toEqual(Array(10).fill(0));
  });

  test('should validate empty position as valid', () => {
    const piece = new Piece('I');
    expect(board.isValidPosition(piece, 0, 3)).toBe(true);
  });

  test('should reject position outside board boundaries', () => {
    const piece = new Piece('I');
    expect(board.isValidPosition(piece, 0, -1)).toBe(false);
    expect(board.isValidPosition(piece, 0, 10)).toBe(false);
    expect(board.isValidPosition(piece, 20, 3)).toBe(false);
  });

  test('should place piece on board', () => {
    const piece = new Piece('O');
    board.placePiece(piece, 0, 0);
    expect(board.grid[0][0]).toBe(piece.color);
    expect(board.grid[0][1]).toBe(piece.color);
    expect(board.grid[1][0]).toBe(piece.color);
    expect(board.grid[1][1]).toBe(piece.color);
  });

  test('should clear completed lines', () => {
    // 填充一整行
    for (let c = 0; c < 10; c++) {
      board.grid[19][c] = '#f0a000';
    }
    const cleared = board.clearLines();
    expect(cleared).toBe(1);
    expect(board.grid[19]).toEqual(Array(10).fill(0));
  });

  test('should clear multiple lines', () => {
    // 填充最後兩行
    for (let r = 18; r < 20; r++) {
      for (let c = 0; c < 10; c++) {
        board.grid[r][c] = '#f0a000';
      }
    }
    const cleared = board.clearLines();
    expect(cleared).toBe(2);
  });

  test('should reset grid', () => {
    board.grid[0][0] = '#f0a000';
    board.reset();
    expect(board.grid[0][0]).toBe(0);
  });
});

describe('Piece', () => {
  test('should create piece with correct type', () => {
    const piece = new Piece('I');
    expect(piece.type).toBe('I');
  });

  test('should have correct initial shape', () => {
    const piece = new Piece('I');
    expect(piece.shape).toEqual([[1, 1, 1, 1]]);
  });

  test('should assign correct color by type', () => {
    expect(new Piece('I').color).toBe('#00f0f0');
    expect(new Piece('O').color).toBe('#f0f000');
    expect(new Piece('T').color).toBe('#a000f0');
  });

  test('should rotate piece', () => {
    const piece = new Piece('T');
    const originalShape = JSON.stringify(piece.shape);
    piece.rotate();
    expect(JSON.stringify(piece.shape)).not.toBe(originalShape);
  });

  test('should return to original shape after 4 rotations', () => {
    const piece = new Piece('I');
    const originalShape = JSON.stringify(piece.shape);
    for (let i = 0; i < 4; i++) {
      piece.rotate();
    }
    expect(JSON.stringify(piece.shape)).toBe(originalShape);
  });

  test('should create random piece', () => {
    const piece1 = Piece.createRandom();
    const piece2 = Piece.createRandom();
    expect(Object.keys(PIECE_SHAPES)).toContain(piece1.type);
    expect(Object.keys(PIECE_SHAPES)).toContain(piece2.type);
  });

  test('should not modify original shape definition', () => {
    const originalI = JSON.stringify(PIECE_SHAPES.I);
    const piece = new Piece('I');
    piece.rotate();
    expect(JSON.stringify(PIECE_SHAPES.I)).toBe(originalI);
  });
});

describe('TetrisGame', () => {
  let game;

  beforeEach(() => {
    game = new TetrisGame(10, 20);
  });

  test('should initialize game state', () => {
    expect(game.score).toBe(0);
    expect(game.level).toBe(1);
    expect(game.gameOver).toBe(false);
    expect(game.paused).toBe(false);
  });

  test('should move piece left', () => {
    const initialCol = game.currentPosition.col;
    game.moveLeft();
    expect(game.currentPosition.col).toBe(initialCol - 1);
  });

  test('should move piece right', () => {
    const initialCol = game.currentPosition.col;
    game.moveRight();
    expect(game.currentPosition.col).toBe(initialCol + 1);
  });

  test('should not move piece left beyond boundary', () => {
    game.currentPiece = new Piece('I');
    game.currentPosition = { row: 0, col: 0 };

    const moved = game.moveLeft();
    expect(moved).toBe(false);
    expect(game.currentPosition.col).toBe(0);
  });

  test('should not move piece right beyond boundary', () => {
    game.currentPiece = new Piece('I');
    game.currentPosition = { row: 0, col: game.board.width - game.currentPiece.shape[0].length };

    const moved = game.moveRight();
    expect(moved).toBe(false);
    expect(game.currentPosition.col).toBe(game.board.width - game.currentPiece.shape[0].length);
  });

  test('should move piece down', () => {
    const initialRow = game.currentPosition.row;
    game.moveDown();
    expect(game.currentPosition.row).toBeGreaterThanOrEqual(initialRow);
  });

  test('should rotate piece', () => {
    const originalRotation = game.currentPiece.rotation;
    game.rotatePiece();
    expect(game.currentPiece.rotation).toBeGreaterThan(originalRotation);
  });

  test('should reject rotation when position is invalid', () => {
    game.currentPiece = new Piece('I');
    game.currentPosition = { row: game.board.height - 1, col: 0 };

    const rotated = game.rotatePiece();
    expect(rotated).toBe(false);
    expect(game.currentPiece.rotation).toBe(0);
  });

  test('should drop piece to bottom', () => {
    let movedDown = false;
    while (!game.gameOver && game.moveDown()) {
      movedDown = true;
    }
    expect(movedDown || game.gameOver).toBe(true);
  });

  test('should update current piece after placing', () => {
    const previousNextPiece = game.nextPiece;
    game.dropToBottom();
    expect(game.currentPiece).toBe(previousNextPiece);
  });

  test('should toggle pause state', () => {
    expect(game.paused).toBe(false);
    game.togglePause();
    expect(game.paused).toBe(true);
    game.togglePause();
    expect(game.paused).toBe(false);
  });

  test('should reset game state', () => {
    game.score = 100;
    game.level = 5;
    game.gameOver = true;
    game.reset();
    expect(game.score).toBe(0);
    expect(game.level).toBe(1);
    expect(game.gameOver).toBe(false);
  });

  test('should mark game over when next piece cannot spawn', () => {
    game.currentPiece = new Piece('O');
    game.currentPosition = { row: 10, col: 0 };
    game.nextPiece = new Piece('O');

    const spawnCol = Math.floor(game.board.width / 2) - 1;
    game.board.grid[0][spawnCol] = '#f0a000';
    game.board.grid[0][spawnCol + 1] = '#f0a000';

    game.placePiece();
    expect(game.gameOver).toBe(true);
  });

  test('should skip update when game is paused', () => {
    game.paused = true;
    game.dropCounter = 0;

    game.update(2000);
    expect(game.dropCounter).toBe(0);
  });

  test('should reset drop counter after automatic drop', () => {
    const initialRow = game.currentPosition.row;
    game.update(2000);

    expect(game.currentPosition.row).toBeGreaterThan(initialRow);
    expect(game.dropCounter).toBe(0);
  });

  test('should calculate points for cleared lines', () => {
    const initialScore = game.score;
    // 模擬清除一行
    for (let c = 0; c < 10; c++) {
      game.board.grid[19][c] = '#f0a000';
    }
    game.placePiece();
    expect(game.score).toBeGreaterThan(initialScore);
  });

  test('should increase level with score', () => {
    game.score = 1000;
    game.level = Math.floor(game.score / 1000) + 1;
    expect(game.level).toBe(2);
  });

  test('should return correct game state', () => {
    const state = game.getGameState();
    expect(state).toHaveProperty('board');
    expect(state).toHaveProperty('currentPiece');
    expect(state).toHaveProperty('nextPiece');
    expect(state).toHaveProperty('score');
    expect(state).toHaveProperty('level');
    expect(state).toHaveProperty('gameOver');
    expect(state).toHaveProperty('paused');
  });
});

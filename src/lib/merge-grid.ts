export type Board = number[][];
export type Direction = "up" | "down" | "left" | "right";

const SIZE = 4;
function createEmptyBoard(): Board {
  return Array.from({ length: SIZE }, () => Array(SIZE).fill(0));
}

function cloneBoard(board: Board): Board {
  return board.map((row) => [...row]);
}

function getEmptyCells(board: Board): [number, number][] {
  const cells: [number, number][] = [];
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      if (board[r][c] === 0) cells.push([r, c]);
    }
  }
  return cells;
}

export function addRandomTile(board: Board): Board {
  const empty = getEmptyCells(board);
  if (empty.length === 0) return board;
  const [r, c] = empty[Math.floor(Math.random() * empty.length)];
  const next = cloneBoard(board);
  next[r][c] = Math.random() < 0.9 ? 2 : 4;
  return next;
}

export function initBoard(): Board {
  let board = createEmptyBoard();
  board = addRandomTile(board);
  board = addRandomTile(board);
  return board;
}

/** Record actual origins for both halves of a merge. Visit each tile once. */
export function move(board: Board, direction: Direction) {
  const next = createEmptyBoard();
  const paths: { from: number; to: number; value: number }[] = [];
  const merged: number[] = [];
  const vertical = direction === "up" || direction === "down";
  const reverse = direction === "right" || direction === "down";
  let score = 0;
  for (let line = 0; line < SIZE; line++) {
    const cells = Array.from({ length: SIZE }, (_, i) => {
      const offset = reverse ? SIZE - 1 - i : i;
      const row = vertical ? offset : line;
      const col = vertical ? line : offset;
      return { row, col, idx: row * SIZE + col, value: board[row][col] };
    });
    const occupied = cells.filter(c => c.value);
    let write = 0;
    for (let i = 0; i < occupied.length; i++) {
      const tile = occupied[i], dest = cells[write++];
      const double = occupied[i + 1]?.value === tile.value;
      next[dest.row][dest.col] = tile.value * (double ? 2 : 1);
      paths.push({ from: tile.idx, to: dest.idx, value: tile.value });
      if (double) {
        score += tile.value * 2;
        merged.push(dest.idx);
        paths.push({ from: occupied[++i].idx, to: dest.idx, value: tile.value });
      }
    }
  }
  return { board: next, score, paths, merged, moved: paths.some(p => p.from !== p.to) };
}

export function canMove(board: Board): boolean {
  // Check for empty cells
  if (getEmptyCells(board).length > 0) return true;
  // Check for adjacent equal cells
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const v = board[r][c];
      if (c + 1 < SIZE && board[r][c + 1] === v) return true;
      if (r + 1 < SIZE && board[r + 1][c] === v) return true;
    }
  }
  return false;
}

export function hasWon(board: Board): boolean {
  for (let r = 0; r < SIZE; r++)
    for (let c = 0; c < SIZE; c++) if (board[r][c] >= 2048) return true;
  return false;
}

export interface Position {
  board: Board;
  score: number;
  keepPlaying: boolean;
  moves: number;
}

/** Only restore complete, playable boards. Older saves contain just a best score. */
export function isPosition(pos: unknown): pos is Position {
  if (!pos || typeof pos !== "object") return false;
  const { board, score, keepPlaying, moves } = pos as Position;
  return Array.isArray(board) && board.length === SIZE &&
    board.every(row => Array.isArray(row) && row.length === SIZE && row.every(v =>
      Number.isSafeInteger(v) && (v === 0 || (v >= 2 && Number.isInteger(Math.log2(v)))))) &&
    board.flat().filter(Boolean).length >= 2 &&
    Number.isSafeInteger(score) && score >= 0 && Number.isSafeInteger(moves) && moves >= 0 &&
    typeof keepPlaying === "boolean";
}

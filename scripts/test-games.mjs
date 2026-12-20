// Run with Node 24 or above: node --test scripts/test-*.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { canMove, hasWon, initBoard, isPosition, move } from "../src/lib/merge-grid.ts";
import { clusterRound } from "../src/lib/cluster-round.ts";
import { rackFor, reshuffle } from "../src/lib/anagram-rack.ts";
import { frameSteps } from "../src/lib/fixed-step.ts";
import { reorder } from "../src/lib/reorder.ts";

const board = row => [row, ...Array.from({ length: 3 }, () => [0, 0, 0, 0])];

test("Each tile merges once, and both sources travel to the same square", () => {
  const input = board([2, 2, 4, 4]);
  const result = move(input, "left");
  assert.deepEqual(result.board, board([4, 8, 0, 0]));
  assert.equal(result.score, 12);
  assert.deepEqual(result.merged, [0, 1]);
  assert.deepEqual(result.paths.map(p => [p.from, p.to]), [[0, 0], [1, 0], [2, 1], [3, 1]]);
  assert.deepEqual(input, board([2, 2, 4, 4]));
  assert.deepEqual(move(board([2, 2, 4, 0]), "left").board, board([4, 4, 0, 0]));
  assert.deepEqual(move(board([2, 2, 2, 0]), "right").board, board([0, 0, 2, 4]));
  assert.equal(move(board([4, 8, 0, 0]), "left").moved, false);
});

test("Vertical moves respect the leading edge, winning tile, and game-over state", () => {
  const b = [1024, 0, 1024, 1024].map(n => [n, 0, 0, 0]);
  assert.deepEqual(move(b, "down").board.map(r => r[0]), [0, 0, 1024, 2048]);
  assert.deepEqual(move(b, "up").board.map(r => r[0]), [2048, 1024, 0, 0]);
  assert.ok(hasWon(move(b, "up").board));
  const full = Array.from({ length: 4 }, (_, r) => Array.from({ length: 4 }, (_, c) => (r + c) % 2 ? 2 : 4));
  assert.equal(canMove(full), false);
  full[3][3] = 2;
  assert.equal(canMove(full), true);
});

test("2048 only restores complete saves with valid tile values", () => {
  const save = { board: initBoard(), moves: 0, score: 0, keepPlaying: false };
  assert.ok(isPosition(save));
  for (const invalid of [null, {}, { ...save, score: -4 }, { ...save, board: board([4, 3, 0, 0]) },
    { ...save, moves: 2.3 }, { ...save, board: [] }]) assert.equal(isPosition(invalid), false);
});

test("Drag and swap skip solved rows and keep every lock in place", () => {
  const list = ["A", "B", "C", "D", "E"];
  const locked = new Set([1, 3]);
  assert.deepEqual(reorder(list, 0, 4, locked), ["C", "B", "E", "D", "A"]);
  assert.deepEqual(reorder(list, 0, 4, locked, true), ["E", "B", "C", "D", "A"]);
  assert.equal(reorder(list, 1, 4, locked), list);
  assert.equal(reorder(list, 4, 3, locked), list);
  assert.deepEqual(list, ["A", "B", "C", "D", "E"]);
});

const groups = ["ABC", "DEF", "GHI", "JKL", "MNO"].map((s, i) => ({ words: [...s], color: String(i), category: s }));
const tries = (...words) => clusterRound(groups, words.map(s => [...s]));
test("Cluster restores near misses without charging repeated or invalid guesses", () => {
  const result = tries("ABD", "BAD", "AAA", "XYZ", "CBA", "ADF");
  assert.equal(result.mistakes, 1);
  assert.equal(result.solved.length, 1);
  assert.deepEqual(result.history.map(h => h.oneAway), [true, false]);
  assert.equal(result.finished, false);
  assert.ok(tries("ABD", "CBA", "DEF", "GHI", "JKL", "MNO").won);
});

test("Cluster ends on the fourth miss even if a later attempt is supplied", () => {
  const result = tries("ADG", "AEG", "BEF", "GHA", "ABC");
  assert.equal(result.history[0].oneAway, false);
  assert.equal(result.solved.length, 0);
  assert.equal(result.mistakes, 4);
  assert.ok(result.finished && !result.won);
});

test("Anagram shuffles preserve duplicate letters and repair mismatched racks", () => {
  const letters = rackFor("letter", "tretel");
  assert.equal(letters.join(""), "TRETEL");
  const ids = letters.map((_, i) => i);
  const order = reshuffle(ids, letters, "LETTER");
  assert.notEqual(order.map(i => letters[i]).join(""), "LETTER");
  assert.deepEqual([...order].sort(), ids);
  assert.deepEqual(rackFor("letter", "terle").sort(), [..."LETTER"].sort());
});

test("Arcade physics simulate 600 ticks in ten seconds across common display rates", () => {
  for (const hz of [30, 60, 90, 120, 144, 165, 240]) {
    const step = frameSteps();
    let ticks = 0;
    for (let i = 0; i <= hz * 10; i++) ticks += step(i * 1000 / hz);
    assert.equal(ticks, 600, hz + " Hz");
  }
});

test("Paused games discard elapsed time, and a stalled frame has a fixed limit", () => {
  const step = frameSteps();
  assert.equal(step(0), 0);
  assert.equal(step(50000, true), 0);
  assert.equal(step(50017), 1);
  assert.equal(step(60000), 5);
});

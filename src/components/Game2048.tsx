"use client";

import GameIntro from "@/components/catalog/GameIntro";
import { useState, useEffect, useRef } from "react";
import { shareOrCopy } from "@/lib/share";
import XShareButton from "@/components/XShareButton";

import { addRandomTile, canMove, hasWon, initBoard, isPosition, move, type Direction, type Position } from "@/lib/merge-grid";
import styles from "./merge.module.css";

const SAVE_KEY = "game-2048-save";
const TILE_COLORS: Record<number, { bg: string; text: string }> = {
  0: { bg: "bg-[#35294319]", text: "" },
  2: { bg: "bg-[#fffdf7]", text: "text-stone-700" },
  4: { bg: "bg-[#ffe5b6]", text: "text-stone-700" },
  8: { bg: "bg-[#ffbb74]", text: "text-[#542912]" },
  16: { bg: "bg-[#eb702e]", text: "text-[#34150b]" },
  32: { bg: "bg-[#d44d20]", text: "text-white" },
  64: { bg: "bg-[#c93752]", text: "text-white" },
  128: { bg: "bg-[#9651c6]", text: "text-white" },
  256: { bg: "bg-[#7242be]", text: "text-white" },
  512: { bg: "bg-[#503a96]", text: "text-white" },
  1024: { bg: "bg-[#252044]", text: "text-white" },
  2048: { bg: "bg-[#ffda59]", text: "text-[#502d18]" },
};

function getTileStyle(value: number) {
  if (value === 0) return TILE_COLORS[0];
  if (value <= 2048) return TILE_COLORS[value] ?? { bg: "bg-purple-500", text: "text-white" };
  return { bg: "bg-purple-700", text: "text-white" };
}

function getTileFontSize(value: number) {
  if (value < 100) return "text-3xl sm:text-4xl";
  if (value < 1000) return "text-2xl sm:text-3xl";
  if (value < 10000) return "text-xl sm:text-2xl";
  return "text-lg sm:text-xl";
}


type Save = { current: Position; previous?: Position; bestScore: number };
const directions: Record<string, Direction> = {
  ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down",
  a: "left", d: "right", w: "up", s: "down",
};

export default function Game2048() {
  const [save, setSave] = useState<Save>();
  const [started, setStarted] = useState(false);
  const [best, setBest] = useState(0);
  const [restart, setRestart] = useState(false);
  const [copied, setCopied] = useState(false);
  const [slide, setSlide] = useState<ReturnType<typeof move>>();
  const pointer = useRef<{ id: number; x: number; y: number } | null>(null);
  const current = save?.current;
  const won = !!current && !current.keepPlaying && hasWon(current.board);
  const over = !!current && !won && !canMove(current.board);
  const stopped = won || over || restart;

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(SAVE_KEY) || "{}");
      const high = Number.isSafeInteger(stored?.bestScore) ? Math.max(0, stored.bestScore) : 0;
      setBest(high);
      if (isPosition(stored?.current)) {
        setSave({ current: stored.current, previous: isPosition(stored.previous) ? stored.previous : undefined, bestScore: Math.max(high, stored.current.score) });
      }
    } catch { /* No saved run. */ }
  }, []);

  useEffect(() => {
    if (!save || !started) return;
    try {
      let older;
      try { older = JSON.parse(localStorage.getItem(SAVE_KEY) || "{}"); } catch { /* Repair malformed data on the next move. */ }
      const bestScore = Number.isSafeInteger(older?.bestScore) ? Math.max(older.bestScore, save.bestScore) : save.bestScore;
      localStorage.setItem(SAVE_KEY, JSON.stringify({ ...save, bestScore }));
    } catch { /* The game also works without persistence. */ }
  }, [save, started]);

  function fresh() {
    setSlide(undefined);
    setSave({ current: { board: initBoard(), moves: 0, score: 0, keepPlaying: false }, bestScore: save?.bestScore ?? best });
    setRestart(false);
    setCopied(false);
    setStarted(true);
  }
  function undo() {
    if (!save?.previous || restart) return;
    setSlide(undefined);
    setCopied(false);
    setSave({ current: save.previous, bestScore: save.bestScore });
  }
  function play(direction: Direction) {
    if (!save || !current || stopped) return;
    const result = move(current.board, direction);
    if (!result.moved) return;
    const score = current.score + result.score;
    setSlide(result);
    setSave({
      previous: current,
      current: { ...current, board: addRandomTile(result.board), moves: current.moves + 1, score },
      bestScore: Math.max(save.bestScore, score),
    });
  }

  useEffect(() => {
    if (!started) return;
    function handle(e: KeyboardEvent) {
      if (e.defaultPrevented || e.ctrlKey || e.altKey || e.metaKey || (e.target instanceof HTMLElement && e.target.closest("input, textarea, dialog, [contenteditable]"))) return;
      if (e.key === "Escape") { setRestart(false); return; }
      if (e.key.toLowerCase() === "u" && !e.repeat) { undo(); return; }
      const dir = directions[e.key.length === 1 ? e.key.toLowerCase() : e.key];
      if (dir && !stopped) { e.preventDefault(); play(dir); }
    }
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  });

  if (!started || !current || !save) return <GameIntro slug="2048"
    instructions="Merge equal tiles to reach 2048. Swipe, drag or use the arrow keys. Undo takes back the last move."
    startLabel={current ? over ? "View last board" : "Resume" : "Play"}
    beforePlay={current ? <p className="mt-3 font-semibold">Score {current.score.toLocaleString()} · Best tile {Math.max(...current.board.flat())}</p> :
      best > 0 && <p className="mt-3 font-semibold">Best score · {best.toLocaleString()}</p>}
    onStart={() => current ? setStarted(true) : fresh()} />;

  const highest = Math.max(...current.board.flat());
  const share = () => `2048 · ${current.score.toLocaleString()} points\nBest tile ${highest} · ${current.moves} moves\nhttps://gamesite.app/arcade/2048`;
  return (
    <div className={styles.game}>
      <div className={styles.header}>
        <h1>2048</h1>
        <div aria-live="polite"><span>Score</span>{current.score.toLocaleString()}
          {!!slide?.score && <b key={current.moves}>+{slide.score}</b>}
        </div>
        <div><span>Best</span>{save.bestScore.toLocaleString()}</div>
      </div>
      <div className={styles.controls}>
        <span>{current.moves} {current.moves === 1 ? "move" : "moves"}</span>
        <button disabled={!save.previous || restart} onClick={undo}>↶ Undo</button>
        <button disabled={stopped} onClick={() => current.moves ? setRestart(true) : fresh()}>New game</button>
      </div>
      <div className={styles.board} role="group" aria-label="Tile board"
        onPointerDown={e => {
          if (stopped || !e.isPrimary || e.button !== 0) return;
          pointer.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerCancel={() => { pointer.current = null; }}
        onPointerUp={e => {
          const start = pointer.current;
          if (!start || start.id !== e.pointerId) return;
          pointer.current = null;
          const dx = e.clientX - start.x, dy = e.clientY - start.y;
          if (Math.max(Math.abs(dx), Math.abs(dy)) < 18) return;
          play(Math.abs(dx) > Math.abs(dy) ? dx > 0 ? "right" : "left" : dy > 0 ? "down" : "up");
        }}>
        <div key={current.moves} className={styles.layer}>
          {current.board.flat().map((value, i) => {
            const tile = getTileStyle(value);
            const effect = !slide || !value ? "" : slide.merged.includes(i) ? styles.merge :
              !slide.board.flat()[i] ? styles.spawn : styles.settle;
            return <div key={i} style={{ gridColumn: i % 4 + 1, gridRow: Math.floor(i / 4) + 1 }} className={`${styles.tile} ${tile.bg} ${tile.text} ${getTileFontSize(value)} ${effect}`}>{value || ""}</div>;
          })}
          {slide?.paths.map(({ from, to, value }) => {
            const tile = getTileStyle(value);
            const dx = from % 4 - to % 4;
            const dy = Math.floor(from / 4) - Math.floor(to / 4);
            return <div aria-hidden="true" key={"from" + from}
              className={`${styles.tile} ${styles.travel} ${tile.bg} ${tile.text} ${getTileFontSize(value)}`}
              style={{ gridColumn: to % 4 + 1, gridRow: Math.floor(to / 4) + 1,
                transform: `translate(calc(${dx} * (100% + var(--gap))),calc(${dy} * (100% + var(--gap))))` }}>{value}</div>;
          })}
        </div>
        {stopped && <section className={styles.overlay}>
          <h2>{restart ? "Start over?" : won ? "You made 2048!" : "No moves left"}</h2>
          <p>{restart ? "This replaces your saved board." : `Top tile ${highest} · ${current.score.toLocaleString()} points`}</p>
          <div>
            {restart ? <button onClick={() => setRestart(false)}>Keep playing</button> : <>
              {won ? <button onClick={() => setSave({ ...save, current: { ...current, keepPlaying: true } })}>Keep going</button> :
                save.previous && <button onClick={undo}>Undo last move</button>}
              <button onClick={async () => setCopied(await shareOrCopy(share()))}>{copied ? "Copied!" : "Copy score"}</button>
              <XShareButton getText={share} />
            </>}
            <button onClick={fresh}>{restart ? "Start over" : "New game"}</button>
          </div>
        </section>}
      </div>
      <p>Swipe, drag or use arrow keys · U to undo</p>
    </div>
  );
}
